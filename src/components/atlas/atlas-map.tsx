"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Crosshair, Layers, Minus, Plus, RotateCcw, Search, X } from "lucide-react";
import { select, zoom, zoomIdentity, geoNaturalEarth1, geoPath } from "d3";
import { feature } from "topojson-client";
import type { FeatureCollection, Geometry } from "geojson";
import type { Topology } from "topojson-specification";
import { CATEGORIES, CONFIDENCE_STYLE, getCategory } from "@/lib/categories";
import { INVESTIGATIONS } from "@/lib/investigations";
import { LOCATIONS } from "@/lib/locations";
import type { CategoryId, Confidence, Locale, MapLocation } from "@/lib/types";
import { pick } from "@/lib/types";
import { useLocale } from "@/lib/locale-context";

const W = 960;
const H = 520;

const REGION_LABELS: { lat: number; lng: number; label: Record<Locale, string> }[] = [
  { lat: 52, lng: 20, label: { ru: "ЕВРОПА", en: "EUROPE", kk: "ЕВРОПА" } },
  { lat: 48, lng: 95, label: { ru: "АЗИЯ", en: "ASIA", kk: "АЗИЯ" } },
  { lat: 44, lng: -102, label: { ru: "С. АМЕРИКА", en: "N. AMERICA", kk: "С. АМЕРИКА" } },
  { lat: -14, lng: -58, label: { ru: "Ю. АМЕРИКА", en: "S. AMERICA", kk: "Ю. АМЕРИКА" } },
  { lat: 4, lng: 22, label: { ru: "АФРИКА", en: "AFRICA", kk: "АФРИКА" } },
  { lat: -26, lng: 134, label: { ru: "ОКЕАНИЯ", en: "OCEANIA", kk: "ОКЕАНИЯ" } },
];

/** Regions where key archives remain restricted — drawn as hatched masks. */
const GEO_MASKS: { lat: number; lng: number; r: number; label: Record<Locale, string> }[] = [
  {
    lat: 37.3,
    lng: -115.8,
    r: 5,
    label: { ru: "Зона ограниченного доступа", en: "Restricted area", kk: "Шектеулі аймақ" },
  },
  {
    lat: -23.8,
    lng: 133.7,
    r: 5,
    label: { ru: "Закрытый объект", en: "Closed facility", kk: "Жабық нысан" },
  },
  {
    lat: 67,
    lng: 62,
    r: 7,
    label: { ru: "Архивы с ограничениями", en: "Restricted archives", kk: "Шектеулі мұрағаттар" },
  },
];

type LayerKey = "heat" | "masks" | "labels" | "activity";

export function AtlasMap({ initialCategory }: { initialCategory?: string }) {
  const { locale, t, map: m } = useLocale();
  const [world, setWorld] = useState<FeatureCollection<Geometry> | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [cats, setCats] = useState<Set<CategoryId>>(
    () => new Set(initialCategory && CATEGORIES.some((c) => c.id === initialCategory) ? [initialCategory as CategoryId] : [])
  );
  const [confs, setConfs] = useState<Set<Confidence>>(() => new Set());
  const [query, setQuery] = useState("");
  const [layers, setLayers] = useState<Record<LayerKey, boolean>>({
    heat: true,
    masks: false,
    labels: true,
    activity: false,
  });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [k, setK] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const svgRef = useRef<SVGSVGElement>(null);
  const gRef = useRef<SVGGElement>(null);
  const behaviorRef = useRef<ReturnType<typeof zoom<SVGSVGElement, unknown>> | null>(null);

  useEffect(() => {
    let alive = true;
    fetch("/data/countries-110m.json")
      .then((r) => {
        if (!r.ok) throw new Error("map data");
        return r.json();
      })
      .then((topo: Topology) => {
        if (!alive) return;
        const fc = feature(topo, topo.objects.countries as never) as unknown as FeatureCollection<Geometry>;
        setWorld(fc);
      })
      .catch(() => {
        if (alive) setLoadError(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  const projection = useMemo(() => {
    const p = geoNaturalEarth1();
    if (world) p.fitExtent([[10, 10], [W - 10, H - 10]], world);
    return p;
  }, [world]);

  const path = useMemo(() => geoPath(projection), [projection]);

  useEffect(() => {
    if (!world || !svgRef.current || !gRef.current) return;
    const svg = svgRef.current;
    const g = gRef.current;
    const behavior = zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 9])
      .on("zoom", (event) => {
        const { x, y, k: kk } = event.transform;
        g.setAttribute("transform", `translate(${x},${y}) scale(${kk})`);
        setK(kk);
      });
    behaviorRef.current = behavior;
    select(svg).call(behavior);
    return () => {
      select(svg).on(".zoom", null);
      behaviorRef.current = null;
    };
  }, [world]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LOCATIONS.filter((l) => {
      if (cats.size > 0 && !cats.has(l.category)) return false;
      if (confs.size > 0 && !confs.has(l.confidence)) return false;
      if (q) {
        const hay = `${l.title.ru} ${l.title.en} ${l.summary.ru} ${l.summary.en} ${l.country}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [cats, confs, query]);

  const visibleIds = useMemo(() => new Set(filtered.map((l) => l.id)), [filtered]);

  const projected = useMemo(
    () =>
      LOCATIONS.map((l) => {
        const xy = projection([l.coords.lng, l.coords.lat]);
        return { loc: l, x: xy?.[0] ?? 0, y: xy?.[1] ?? 0 };
      }),
    [projection]
  );

  const heatCells = useMemo(() => {
    const cells = new Map<string, { x: number; y: number; n: number }>();
    for (const p of projected) {
      if (!visibleIds.has(p.loc.id)) continue;
      const key = `${Math.round(p.loc.coords.lng / 15)}:${Math.round(p.loc.coords.lat / 15)}`;
      const c = cells.get(key);
      if (c) c.n += 1;
      else cells.set(key, { x: p.x, y: p.y, n: 1 });
    }
    return [...cells.values()].filter((c) => c.n >= 2);
  }, [projected, visibleIds]);

  const activityCells = useMemo(() => heatCells.filter((c) => c.n >= 2), [heatCells]);

  const selected = selectedId ? LOCATIONS.find((l) => l.id === selectedId) ?? null : null;
  const selectedInv = useMemo(
    () =>
      selected
        ? INVESTIGATIONS.filter((i) => selected.investigationIds.includes(i.id))
        : [],
    [selected]
  );

  const zoomBy = (f: number) => {
    if (svgRef.current && behaviorRef.current) {
      select(svgRef.current).call(behaviorRef.current.scaleBy, f);
    }
  };
  const resetZoom = () => {
    if (svgRef.current && behaviorRef.current) {
      select(svgRef.current).call(behaviorRef.current.transform, zoomIdentity);
    }
  };

  const toggleCat = (id: CategoryId) =>
    setCats((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  const toggleConf = (id: Confidence) =>
    setConfs((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const resetAll = () => {
    setCats(new Set());
    setConfs(new Set());
    setQuery("");
    setSelectedId(null);
    resetZoom();
  };

  const layerLabels: Record<LayerKey, string> = {
    heat: m.heat,
    masks: m.masks,
    labels: m.regionLabels,
    activity: m.activityZones,
  };

  const markerR = 4.2 / k;

  const FiltersPanel = (
    <div className="space-y-5">
      <div>
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="h-9 w-full border border-input bg-card/60 pl-8 pr-3 text-xs text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>
      </div>

      <div>
        <div className="mb-2 font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
          {t.categories}
        </div>
        <div className="space-y-1">
          {CATEGORIES.map((c) => {
            const active = cats.size === 0 || cats.has(c.id);
            const chosen = cats.has(c.id);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => toggleCat(c.id)}
                className={`flex w-full items-center gap-2.5 border px-2.5 py-1.5 text-left transition-colors ${
                  chosen
                    ? "border-border bg-card"
                    : active
                      ? "border-transparent hover:bg-card/60"
                      : "border-transparent opacity-45 hover:opacity-80"
                }`}
              >
                <span
                  className="h-2 w-2 shrink-0 rotate-45"
                  style={{ background: c.color, boxShadow: chosen ? `0 0 8px ${c.color}` : undefined }}
                  aria-hidden
                />
                <span className="font-mono text-[9px] tracking-[0.14em] text-muted-foreground">
                  {c.code}
                </span>
                <span className="truncate text-xs">{pick(c.name, locale)}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-2 font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
          {t.confidence}
        </div>
        <div className="flex flex-wrap gap-1">
          {(["confirmed", "documented", "disputed", "unverified"] as Confidence[]).map((c) => {
            const chosen = confs.has(c);
            return (
              <button
                key={c}
                type="button"
                onClick={() => toggleConf(c)}
                className={`border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] transition-colors ${
                  chosen
                    ? CONFIDENCE_STYLE[c].className
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {pick(CONFIDENCE_STYLE[c].label, locale)}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
          <Layers className="h-3 w-3" />
          {t.layers}
        </div>
        <div className="space-y-1">
          {(Object.keys(layerLabels) as LayerKey[]).map((key) => (
            <label
              key={key}
              className="flex cursor-pointer items-center gap-2.5 px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              <input
                type="checkbox"
                checked={layers[key]}
                onChange={(e) => setLayers((s) => ({ ...s, [key]: e.target.checked }))}
                className="h-3 w-3 accent-[hsl(352_58%_45%)]"
              />
              {layerLabels[key]}
            </label>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={resetAll}
        className="flex items-center gap-2 px-1 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
      >
        <RotateCcw className="h-3 w-3" />
        {t.reset}
      </button>
    </div>
  );

  return (
    <div>
      {/* Mobile filter toggle */}
      <div className="mb-3 flex items-center justify-between gap-3 lg:hidden">
        <button
          type="button"
          onClick={() => setFiltersOpen((v) => !v)}
          className="flex h-9 items-center gap-2 border border-border px-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
          aria-expanded={filtersOpen}
        >
          <Layers className="h-3.5 w-3.5" />
          {t.filters}
        </button>
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
          {m.countShown}: {filtered.length}
        </span>
      </div>

      <div className="flex gap-5">
        {/* Sidebar (desktop) */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="corner-frame sticky top-20 border border-border/70 bg-card/30 p-4">
            {FiltersPanel}
            <div className="mt-5 border-t border-border/60 pt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
              {m.countShown}: <span className="text-foreground">{filtered.length}</span>
            </div>
          </div>
        </aside>

        {/* Mobile filters */}
        {filtersOpen && (
          <div className="fixed inset-x-0 bottom-0 top-14 z-40 overflow-y-auto border-t border-border bg-background/97 p-4 backdrop-blur lg:hidden">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em]">{t.filters}</span>
              <button type="button" onClick={() => setFiltersOpen(false)} aria-label={t.close}>
                <X className="h-5 w-5 text-muted-foreground" />
              </button>
            </div>
            {FiltersPanel}
            <button
              type="button"
              onClick={() => setFiltersOpen(false)}
              className="mt-6 w-full border border-primary/40 bg-primary/15 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em]"
            >
              {t.close}
            </button>
          </div>
        )}

        {/* Map */}
        <div className="relative min-w-0 flex-1">
          <div className="corner-frame relative overflow-hidden border border-border/70 bg-[#07090d]">
            <svg
              ref={svgRef}
              viewBox={`0 0 ${W} ${H}`}
              className="block h-[52vh] min-h-[340px] w-full cursor-grab touch-none select-none active:cursor-grabbing lg:h-[calc(100vh-220px)]"
              role="img"
              aria-label={m.title}
            >
              <defs>
                <radialGradient id="da-heat" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="hsl(352 70% 45%)" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="hsl(352 70% 45%)" stopOpacity="0" />
                </radialGradient>
                <pattern id="da-mask" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <rect width="6" height="6" fill="hsl(220 20% 8%)" fillOpacity="0.55" />
                  <line x1="0" y1="0" x2="0" y2="6" stroke="hsl(352 40% 50% / 0.35)" strokeWidth="1" />
                </pattern>
              </defs>

              <g ref={gRef}>
                <rect x={-W} y={-H} width={W * 3} height={H * 3} fill="transparent" />
                {world &&
                  world.features.map((f, i) => (
                    <path
                      key={i}
                      d={path(f) ?? undefined}
                      fill="hsl(220 16% 10%)"
                      stroke="hsl(220 14% 20%)"
                      strokeWidth={0.5}
                      vectorEffect="non-scaling-stroke"
                    />
                  ))}

                {layers.heat &&
                  heatCells.map((c, i) => (
                    <circle
                      key={`heat-${i}`}
                      cx={c.x}
                      cy={c.y}
                      r={(c.n * 26) / k}
                      fill="url(#da-heat)"
                      pointerEvents="none"
                    />
                  ))}

                {layers.activity &&
                  activityCells.map((c, i) => (
                    <circle
                      key={`act-${i}`}
                      cx={c.x}
                      cy={c.y}
                      r={(c.n * 20) / k}
                      fill="none"
                      stroke="hsl(352 70% 55% / 0.4)"
                      strokeWidth={1}
                      strokeDasharray="4 3"
                      vectorEffect="non-scaling-stroke"
                      pointerEvents="none"
                    />
                  ))}

                {layers.masks &&
                  GEO_MASKS.map((mk, i) => {
                    const xy = projection([mk.lng, mk.lat]);
                    if (!xy) return null;
                    return (
                      <g key={`mask-${i}`} pointerEvents="none">
                        <circle cx={xy[0]} cy={xy[1]} r={mk.r * (W / 360) / k} fill="url(#da-mask)" />
                        <circle
                          cx={xy[0]}
                          cy={xy[1]}
                          r={mk.r * (W / 360) / k}
                          fill="none"
                          stroke="hsl(352 40% 50% / 0.5)"
                          strokeWidth={0.6}
                          strokeDasharray="3 3"
                          vectorEffect="non-scaling-stroke"
                        />
                        <text
                          x={xy[0]}
                          y={xy[1] - mk.r * (W / 360) / k - 4 / k}
                          textAnchor="middle"
                          fontSize={8 / k}
                          fill="hsl(352 40% 65% / 0.8)"
                          fontFamily="var(--font-mono)"
                        >
                          {mk.label[locale]}
                        </text>
                      </g>
                    );
                  })}

                {layers.labels &&
                  REGION_LABELS.map((r, i) => {
                    const xy = projection([r.lng, r.lat]);
                    if (!xy) return null;
                    return (
                      <text
                        key={`rl-${i}`}
                        x={xy[0]}
                        y={xy[1]}
                        textAnchor="middle"
                        fontSize={9 / k}
                        letterSpacing={2 / k}
                        fill="hsl(215 15% 55% / 0.55)"
                        fontFamily="var(--font-mono)"
                        pointerEvents="none"
                      >
                        {r.label[locale]}
                      </text>
                    );
                  })}

                {projected.map((p) => {
                  const shown = visibleIds.has(p.loc.id);
                  if (!shown) return null;
                  const color = getCategory(p.loc.category).color;
                  const isSel = selectedId === p.loc.id;
                  const hollow = p.loc.confidence === "unverified";
                  return (
                    <g
                      key={p.loc.id}
                      onClick={() => setSelectedId(p.loc.id)}
                      className="cursor-pointer"
                      role="button"
                      aria-label={pick(p.loc.title, locale)}
                    >
                      {isSel && (
                        <circle
                          cx={p.x}
                          cy={p.y}
                          r={(markerR + 4 / k) * 1.6}
                          fill="none"
                          stroke={color}
                          strokeWidth={1}
                          strokeDasharray="2 2"
                          vectorEffect="non-scaling-stroke"
                          pointerEvents="none"
                        />
                      )}
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r={markerR}
                        fill={hollow ? "hsl(220 18% 5%)" : color}
                        stroke={color}
                        strokeWidth={1.2}
                        opacity={p.loc.confidence === "disputed" ? 0.75 : 1}
                        vectorEffect="non-scaling-stroke"
                      />
                      <title>{pick(p.loc.title, locale)}</title>
                    </g>
                  );
                })}
              </g>
            </svg>

            {/* Map controls */}
            <div className="absolute right-3 top-3 flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => zoomBy(1.4)}
                disabled={!world}
                aria-label={m.zoomIn}
                className="flex h-8 w-8 items-center justify-center border border-border bg-background/85 text-muted-foreground backdrop-blur transition-colors hover:text-foreground disabled:opacity-40"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => zoomBy(1 / 1.4)}
                disabled={!world}
                aria-label={m.zoomOut}
                className="flex h-8 w-8 items-center justify-center border border-border bg-background/85 text-muted-foreground backdrop-blur transition-colors hover:text-foreground disabled:opacity-40"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={resetZoom}
                disabled={!world}
                aria-label={m.resetView}
                className="flex h-8 w-8 items-center justify-center border border-border bg-background/85 text-muted-foreground backdrop-blur transition-colors hover:text-foreground disabled:opacity-40"
              >
                <Crosshair className="h-3.5 w-3.5" />
              </button>
            </div>

            {!world && !loadError && (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="animate-pulse font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  {t.loading}
                </span>
              </div>
            )}
            {loadError && (
              <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-destructive">
                  {t.error}: /data/countries-110m.json
                </span>
              </div>
            )}
          </div>
          <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground/70">
            {m.hint}
          </p>
        </div>
      </div>

      {/* Dossier panel — desktop */}
      {selected && (
        <div className="pointer-events-none fixed bottom-6 right-6 top-20 z-40 hidden w-80 lg:block">
          <DossierCard
            loc={selected}
            investigations={selectedInv}
            locale={locale}
            onClose={() => setSelectedId(null)}
          />
        </div>
      )}

      {/* Dossier panel — mobile */}
      {selected && (
        <div className="fixed inset-x-3 bottom-3 z-40 lg:hidden">
          <DossierCard
            loc={selected}
            investigations={selectedInv}
            locale={locale}
            onClose={() => setSelectedId(null)}
          />
        </div>
      )}
    </div>
  );
}

function DossierCard({
  loc,
  investigations,
  locale,
  onClose,
}: {
  loc: MapLocation;
  investigations: { id: string; slug: string; title: { ru: string; en: string } }[];
  locale: Locale;
  onClose: () => void;
}) {
  const { t, map: m } = useLocale();
  const cat = getCategory(loc.category);
  const conf = CONFIDENCE_STYLE[loc.confidence];

  return (
    <div className="pointer-events-auto corner-frame max-h-full overflow-y-auto border border-primary/25 bg-background/95 shadow-2xl shadow-black/60 backdrop-blur animate-fade-up">
      <div className="flex items-start justify-between gap-3 border-b border-border/60 px-4 py-3">
        <div>
          <div className="font-mono text-[9px] uppercase tracking-[0.25em]" style={{ color: cat.color }}>
            {cat.code} · {cat.name[locale] ?? cat.name.ru}
          </div>
          <h3 className="mt-1 font-display text-base font-medium leading-snug">
            {pick(loc.title, locale)}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="mt-0.5 text-muted-foreground transition-colors hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-4 px-4 py-4">
        <p className="text-xs leading-relaxed text-muted-foreground">{pick(loc.summary, locale)}</p>

        <p className="border-l-2 border-primary/50 pl-3 text-xs italic leading-relaxed text-foreground/85">
          {pick(loc.statusNote, locale)}
        </p>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-2 border-y border-border/50 py-3 font-mono text-[10px]">
          <div>
            <dt className="text-muted-foreground/70">{t.coordinates}</dt>
            <dd className="mt-0.5">
              {loc.coords.lat.toFixed(2)}°, {loc.coords.lng.toFixed(2)}°
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground/70">{t.country}</dt>
            <dd className="mt-0.5">{loc.country}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground/70">{t.year}</dt>
            <dd className="mt-0.5">{loc.year}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground/70">{t.confidence}</dt>
            <dd className={`mt-0.5 inline-block border px-1.5 py-0.5 ${conf.className}`}>
              {pick(conf.label, locale)}
            </dd>
          </div>
        </dl>

        {investigations.length > 0 && (
          <div>
            <div className="mb-1.5 font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
              {t.related}
            </div>
            <div className="space-y-1">
              {investigations.map((inv) => (
                <Link
                  key={inv.id}
                  href={`/investigations/${inv.slug}`}
                  className="flex items-center gap-2 text-xs text-foreground/90 transition-colors hover:text-primary"
                >
                  <span className="text-primary/70">▸</span>
                  {pick(inv.title, locale)}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div>
          <div className="mb-1.5 font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
            {t.sources}
          </div>
          <ul className="space-y-1">
            {loc.sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-words text-xs text-muted-foreground underline decoration-border underline-offset-2 transition-colors hover:text-foreground"
                >
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="font-mono text-[8px] uppercase tracking-[0.25em] text-muted-foreground/50">
          {m.dossier}
        </div>
      </div>
    </div>
  );
}
