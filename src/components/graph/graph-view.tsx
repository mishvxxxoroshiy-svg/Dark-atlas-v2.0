"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Crosshair } from "lucide-react";
import { GRAPH_ENTITIES, GRAPH_LINKS } from "@/lib/graph";
import { INVESTIGATIONS } from "@/lib/investigations";
import { pick } from "@/lib/types";
import type { EntityKind, Locale } from "@/lib/types";
import { useLocale } from "@/lib/locale-context";

const W = 960;
const H = 620;

const KIND_COLOR: Record<EntityKind, string> = {
  person: "#e0524a",
  org: "#d9a441",
  place: "#4fa8c7",
  event: "#9b7ede",
  document: "#63b463",
  investigation: "#ff4d3d",
  location: "#8a8f98",
};

interface Node {
  id: string;
  x: number;
  y: number;
}

/** Deterministic layout: seeded ring + repulsion/spring relaxation (no RNG). */
function computeLayout(): Map<string, Node> {
  const nodes: Node[] = GRAPH_ENTITIES.map((e, i) => {
    const angle = (2 * Math.PI * i) / GRAPH_ENTITIES.length;
    const ring = e.kind === "investigation" ? 130 : 210;
    return { id: e.id, x: W / 2 + ring * Math.cos(angle), y: H / 2 + ring * 0.82 * Math.sin(angle) };
  });
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const links = GRAPH_LINKS.map((l) => ({ s: byId.get(l.source)!, t: byId.get(l.target)! })).filter(
    (l) => l.s && l.t
  );

  for (let step = 0; step < 260; step++) {
    const cooling = 1 - step / 300;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        let dx = a.x - b.x;
        let dy = a.y - b.y;
        let dist = Math.hypot(dx, dy) || 0.01;
        if (dist < 240) {
          const force = ((240 - dist) / dist) * 0.028 * cooling;
          dx *= force;
          dy *= force;
          a.x += dx;
          a.y += dy;
          b.x -= dx;
          b.y -= dy;
        }
      }
    }
    for (const l of links) {
      const dx = l.t.x - l.s.x;
      const dy = l.t.y - l.s.y;
      const dist = Math.hypot(dx, dy) || 0.01;
      const rest = 200;
      const force = ((dist - rest) / dist) * 0.014 * cooling;
      l.s.x += dx * force;
      l.s.y += dy * force;
      l.t.x -= dx * force;
      l.t.y -= dy * force;
    }
    for (const n of nodes) {
      n.x += (W / 2 - n.x) * 0.004;
      n.y += (H / 2 - n.y) * 0.004;
      n.x = Math.min(W - 70, Math.max(70, n.x));
      n.y = Math.min(H - 46, Math.max(46, n.y));
    }
  }
  return byId;
}

const KIND_KEY: Record<EntityKind, "kindPerson" | "kindOrg" | "kindPlace" | "kindEvent" | "kindDocument" | "kindInvestigation" | "kindLocation"> = {
  person: "kindPerson",
  org: "kindOrg",
  place: "kindPlace",
  event: "kindEvent",
  document: "kindDocument",
  investigation: "kindInvestigation",
  location: "kindLocation",
};

export function GraphView() {
  const { locale, t, L } = useLocale();
  const [selected, setSelected] = useState<string | null>(null);
  const layout = useMemo(() => computeLayout(), []);

  const kindLabel = (k: EntityKind) => t[KIND_KEY[k]];

  const selectedEntity = selected ? GRAPH_ENTITIES.find((e) => e.id === selected) ?? null : null;
  const selectedLinks = selected ? GRAPH_LINKS.filter((l) => l.source === selected || l.target === selected) : [];
  const linkedCases = selectedEntity
    ? INVESTIGATIONS.filter((inv) => inv.entityIds.includes(selectedEntity.id))
    : [];

  const dimmed = (linkSource: string, linkTarget: string) =>
    selected !== null && linkSource !== selected && linkTarget !== selected;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="corner-frame relative border border-border/70 bg-card/20">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={t.graphLegend}>
          {GRAPH_LINKS.map((link) => {
            const a = layout.get(link.source);
            const b = layout.get(link.target);
            if (!a || !b) return null;
            const dim = dimmed(link.source, link.target);
            const active = selected === link.source || selected === link.target;
            const confirmed = link.confidence === "confirmed";
            return (
              <g key={`${link.source}->${link.target}`} opacity={dim ? 0.12 : 1}>
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={confirmed ? "#ff4d3d" : "#8a8f98"}
                  strokeWidth={active ? 2 : 1.2}
                  strokeDasharray={confirmed ? undefined : "5 5"}
                  opacity={confirmed ? 0.75 : 0.55}
                />
                {active && (
                  <text
                    x={(a.x + b.x) / 2}
                    y={(a.y + b.y) / 2 - 6}
                    textAnchor="middle"
                    className="fill-foreground"
                    fontSize={10}
                    fontFamily="var(--font-mono), monospace"
                  >
                    {pick(link.label, locale)}
                  </text>
                )}
              </g>
            );
          })}

          {GRAPH_ENTITIES.map((entity) => {
            const p = layout.get(entity.id);
            if (!p) return null;
            const connected = selectedLinks.some((l) => l.source === entity.id || l.target === entity.id);
            const dim = selected !== null && selected !== entity.id && !connected;
            const isSel = selected === entity.id;
            const color = KIND_COLOR[entity.kind];
            return (
              <g
                key={entity.id}
                transform={`translate(${p.x},${p.y})`}
                opacity={dim ? 0.22 : 1}
                className="cursor-pointer"
                onClick={() => setSelected(isSel ? null : entity.id)}
              >
                {isSel && <circle r={17} fill="none" stroke={color} strokeWidth={1} opacity={0.5} />}
                <circle r={7.5} fill={color} opacity={0.9} />
                <circle r={12.5} fill="none" stroke={color} strokeWidth={0.8} opacity={0.4} />
                <text
                  y={26}
                  textAnchor="middle"
                  fontSize={10.5}
                  className="fill-foreground"
                  fontFamily="var(--font-mono), monospace"
                >
                  {pick(entity.name, locale)}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="flex flex-wrap gap-x-5 gap-y-1.5 border-t border-border/60 px-4 py-3">
          {(Object.keys(KIND_COLOR) as EntityKind[]).map((kind) => (
            <span key={kind} className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
              <span className="inline-block h-2 w-2 rounded-full" style={{ background: KIND_COLOR[kind] }} />
              {kindLabel(kind)}
            </span>
          ))}
          <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
            <span className="inline-block h-px w-5 bg-[#ff4d3d]" />
            {t.confirmedLinks}
          </span>
          <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
            <span className="inline-block h-px w-5 border-t border-dashed border-[#8a8f98]" />
            {t.probableLinks}
          </span>
        </div>
      </div>

      <aside className="border border-border/70 bg-card/30 p-5">
        {selectedEntity ? (
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: KIND_COLOR[selectedEntity.kind] }} />
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                {kindLabel(selectedEntity.kind)}
              </span>
              {selectedEntity.years && (
                <span className="ml-auto font-mono text-[9px] text-muted-foreground/70">{selectedEntity.years}</span>
              )}
            </div>
            <h2 className="mt-2 font-display text-lg font-medium leading-snug tracking-wide">
              {L(selectedEntity.name)}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{L(selectedEntity.note)}</p>

            <h3 className="mt-5 font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
              {t.connections} · {selectedLinks.length}
            </h3>
            <ul className="mt-2 space-y-2">
              {selectedLinks.map((link) => {
                const otherId = link.source === selectedEntity.id ? link.target : link.source;
                const other = GRAPH_ENTITIES.find((e) => e.id === otherId);
                if (!other) return null;
                return (
                  <li key={`${link.source}->${link.target}`}>
                    <button
                      type="button"
                      onClick={() => setSelected(otherId)}
                      className="block w-full border border-border/60 bg-card/40 p-2.5 text-left transition-colors hover:border-primary/40"
                    >
                      <div className="text-xs font-medium text-foreground/90">{L(other.name)}</div>
                      <div className="mt-0.5 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em]">
                        <span className="text-muted-foreground">{pick(link.label, locale)}</span>
                        <span className={link.confidence === "confirmed" ? "text-[#ff4d3d]" : "text-[#8a8f98]"}>
                          · {link.confidence === "confirmed" ? t.linkConfirmed : t.linkProbable}
                        </span>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>

            {linkedCases.length > 0 && (
              <>
                <h3 className="mt-5 font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                  {t.linkedCases}
                </h3>
                <ul className="mt-2 space-y-2">
                  {linkedCases.map((inv) => (
                    <li key={inv.id}>
                      <Link
                        href={`/investigations/${inv.slug}`}
                        className="flex items-center gap-2 border border-primary/30 bg-primary/5 p-2.5 text-xs text-primary transition-colors hover:bg-primary/15"
                      >
                        <Crosshair className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                        {pick(inv.title, locale)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        ) : (
          <p className="text-xs leading-relaxed text-muted-foreground">{t.graphSelectNode}</p>
        )}
      </aside>
    </div>
  );
}

export type { Locale };
