"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { GRAPH_ENTITIES, GRAPH_LINKS } from "@/lib/graph";
import { INVESTIGATIONS } from "@/lib/investigations";
import type { EntityKind, Locale } from "@/lib/types";
import { pick } from "@/lib/types";

export interface GraphLabels {
  kinds: Record<EntityKind, string>;
  confirmedLinks: string;
  probableLinks: string;
  connections: string;
  probableShort: string;
  selectHint: string;
  openCase: string;
}

const KIND_COLORS: Record<EntityKind, string> = {
  person: "#e5484d",
  org: "#f5a524",
  place: "#3dd6c3",
  event: "#f5a524",
  document: "#9e6ce0",
  investigation: "#e5484d",
  location: "#3dd6c3",
};

/** Deterministic cluster layout — positions are fixed, not simulated. */
const POSITION: Record<string, { x: number; y: number }> = {
  "ent-kholat": { x: 130, y: 110 },
  "ent-dyatlov-igor": { x: 250, y: 90 },
  "ent-case15": { x: 250, y: 185 },
  "ent-upi": { x: 365, y: 110 },
  "ent-sverdlovsk-region": { x: 445, y: 185 },
  "ent-goloshchekin": { x: 140, y: 380 },
  "ent-kazakh-assr": { x: 260, y: 428 },
  "ent-census-1937": { x: 140, y: 472 },
  "ent-spr": { x: 665, y: 115 },
  "ent-hodgson-house": { x: 755, y: 175 },
  "ent-metpolice": { x: 640, y: 375 },
  "ent-swinburn": { x: 565, y: 448 },
  "ent-dear-boss": { x: 762, y: 368 },
  "ent-whitechapel": { x: 718, y: 458 },
};

function splitName(name: string): string[] {
  const words = name.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    if ((current + " " + w).trim().length > 16 && current) {
      lines.push(current);
      current = w;
    } else {
      current = (current + " " + w).trim();
    }
    if (lines.length === 2) break;
  }
  if (current && lines.length < 2) lines.push(current);
  if (lines.length === 2 && words.join(" ").length > lines.join(" ").length + 2) {
    lines[1] = lines[1].slice(0, 14) + "…";
  }
  return lines.slice(0, 2);
}

export function GraphView({ locale, labels }: { locale: Locale; labels: GraphLabels }) {
  const [selected, setSelected] = useState<string | null>(null);

  const casesByEntity = useMemo(() => {
    const map = new Map<string, { slug: string; title: string }[]>();
    for (const inv of INVESTIGATIONS) {
      for (const ent of inv.entityIds) {
        const list = map.get(ent) ?? [];
        list.push({ slug: inv.slug, title: pick(inv.title, locale) });
        map.set(ent, list);
      }
    }
    return map;
  }, [locale]);

  const relatedLinks = useMemo(
    () => (selected ? GRAPH_LINKS.filter((l) => l.source === selected || l.target === selected) : []),
    [selected]
  );
  const selectedEntity = selected ? GRAPH_ENTITIES.find((e) => e.id === selected) ?? null : null;

  const isActive = (a: string, b: string) => !selected || a === selected || b === selected;

  return (
    <div className="mt-8">
      {/* Legend and counters */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
        <span className="flex items-center gap-2">
          <svg width="26" height="6" aria-hidden>
            <line x1="0" y1="3" x2="26" y2="3" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          {labels.confirmedLinks} · {GRAPH_LINKS.filter((l) => l.confidence === "confirmed").length}
        </span>
        <span className="flex items-center gap-2">
          <svg width="26" height="6" aria-hidden>
            <line x1="0" y1="3" x2="26" y2="3" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
          </svg>
          {labels.probableLinks} · {GRAPH_LINKS.filter((l) => l.confidence === "probable").length}
        </span>
        <span className="text-muted-foreground/60">Σ {GRAPH_ENTITIES.length}</span>
      </div>

      <div className="mt-4 grid gap-5 lg:grid-cols-[1fr_300px]">
        {/* Scheme */}
        <div className="corner-frame overflow-x-auto border border-border/70 bg-card/20 p-2">
          <svg
            viewBox="0 0 960 560"
            className="h-auto w-full min-w-[720px]"
            role="img"
            aria-label={labels.confirmedLinks + " / " + labels.probableLinks}
          >
            {GRAPH_LINKS.map((l, i) => {
              const a = POSITION[l.source];
              const b = POSITION[l.target];
              if (!a || !b) return null;
              const active = isActive(l.source, l.target);
              const mx = (a.x + b.x) / 2;
              const my = (a.y + b.y) / 2;
              return (
                <g key={i} className={active ? "" : "opacity-25"}>
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={l.confidence === "confirmed" ? "currentColor" : "currentColor"}
                    className={l.confidence === "confirmed" ? "text-border" : "text-muted-foreground/70"}
                    strokeWidth={active && selected ? 1.8 : 1.2}
                    strokeDasharray={l.confidence === "confirmed" ? undefined : "5 4"}
                  />
                  <text
                    x={mx}
                    y={my - 4}
                    textAnchor="middle"
                    className={`fill-muted-foreground font-mono ${selected ? "text-[8px]" : "text-[8px]"}`}
                    fontSize="8.5"
                  >
                    {pick(l.label, locale)}
                  </text>
                </g>
              );
            })}

            {GRAPH_ENTITIES.map((e) => {
              const p = POSITION[e.id];
              if (!p) return null;
              const isSelected = selected === e.id;
              const connected = relatedLinks.some((l) => l.source === e.id || l.target === e.id);
              const dim = Boolean(selected) && !isSelected && !connected;
              const color = KIND_COLORS[e.kind];
              const lines = splitName(pick(e.name, locale));
              return (
                <g
                  key={e.id}
                  className={`cursor-pointer transition-opacity ${dim ? "opacity-25" : "opacity-100"}`}
                  onClick={() => setSelected(isSelected ? null : e.id)}
                  onKeyDown={(ev) => {
                    if (ev.key === "Enter" || ev.key === " ") {
                      ev.preventDefault();
                      setSelected(isSelected ? null : e.id);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isSelected}
                >
                  {isSelected && (
                    <circle cx={p.x} cy={p.y} r={15} fill="none" stroke={color} strokeWidth="1" opacity="0.7" />
                  )}
                  <circle cx={p.x} cy={p.y} r={22} fill="transparent" />
                  <circle cx={p.x} cy={p.y} r={7} fill={color} stroke="#0a0a0c" strokeWidth="1.5" />
                  {lines.map((line, li) => (
                    <text
                      key={li}
                      x={p.x}
                      y={p.y + 22 + li * 10}
                      textAnchor="middle"
                      fontSize="9.5"
                      className={`fill-foreground font-mono ${isSelected ? "fill-primary" : ""}`}
                    >
                      {line}
                    </text>
                  ))}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Detail panel */}
        <aside className="border border-border/70 bg-background p-4">
          {!selectedEntity && (
            <p className="text-xs leading-relaxed text-muted-foreground">{labels.selectHint}</p>
          )}
          {selectedEntity && (
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: KIND_COLORS[selectedEntity.kind] }}
                  aria-hidden
                />
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                  {labels.kinds[selectedEntity.kind]}
                  {selectedEntity.years ? ` · ${selectedEntity.years}` : ""}
                </span>
              </div>
              <h2 className="mt-2 font-display text-base font-medium leading-snug tracking-wide">
                {pick(selectedEntity.name, locale)}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {pick(selectedEntity.note, locale)}
              </p>

              <h3 className="mt-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                {labels.connections} · {relatedLinks.length}
              </h3>
              <ul className="mt-2 space-y-2">
                {relatedLinks.map((l, i) => {
                  const otherId = l.source === selectedEntity.id ? l.target : l.source;
                  const other = GRAPH_ENTITIES.find((e) => e.id === otherId);
                  const outgoing = l.source === selectedEntity.id;
                  return (
                    <li key={i} className="border-l border-border pl-2.5 text-xs leading-relaxed">
                      <button
                        type="button"
                        onClick={() => setSelected(otherId)}
                        className="text-left text-foreground/90 transition-colors hover:text-primary"
                      >
                        {outgoing ? "→" : "←"} {other ? pick(other.name, locale) : otherId}
                      </button>
                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] text-muted-foreground">{pick(l.label, locale)}</span>
                        {l.confidence === "probable" && (
                          <span className="border border-amber-500/40 bg-amber-500/10 px-1 font-mono text-[8px] uppercase tracking-[0.12em] text-amber-300">
                            {labels.probableShort}
                          </span>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>

              {(casesByEntity.get(selectedEntity.id)?.length ?? 0) > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border/50 pt-3">
                  {casesByEntity.get(selectedEntity.id)!.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/investigations/${c.slug}`}
                      className="border border-primary/40 bg-primary/10 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-primary transition-colors hover:bg-primary/20"
                    >
                      {labels.openCase}: {c.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
