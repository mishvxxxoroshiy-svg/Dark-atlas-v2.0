"use client";

import { useMemo, useState } from "react";

export interface GraphEntityDTO {
  id: string;
  kind: string;
  name: string;
  note: string;
  years?: string;
}

export interface GraphLinkDTO {
  source: string;
  target: string;
  label: string;
  confidence: "confirmed" | "probable";
}

export interface GraphViewLabels {
  confirmedLinks: string;
  probableLinks: string;
  entities: string;
  related: string;
  reset: string;
}

const KIND_COLOR: Record<string, string> = {
  person: "#e2504c",
  org: "#d9a441",
  place: "#4c9e8f",
  document: "#9a7bd4",
  location: "#6b8cae",
};

const W = 760;
const H = 540;
const NODE_R = 11;
const CONFIRMED_STROKE = "#94949c";
const ACTIVE_STROKE = "#e2504c";

interface Pos {
  x: number;
  y: number;
}

function truncate(name: string): string {
  return name.length > 26 ? `${name.slice(0, 25)}…` : name;
}

function computeLayout(entities: GraphEntityDTO[], links: GraphLinkDTO[]): Map<string, Pos> {
  const parent = new Map<string, string>();
  for (const e of entities) parent.set(e.id, e.id);
  const find = (x: string): string => {
    let root = x;
    while (parent.get(root) !== root) root = parent.get(root) as string;
    return root;
  };
  for (const l of links) {
    if (!parent.has(l.source) || !parent.has(l.target)) continue;
    const a = find(l.source);
    const b = find(l.target);
    if (a !== b) parent.set(a, b);
  }

  const clusters = new Map<string, string[]>();
  for (const e of entities) {
    const root = find(e.id);
    const members = clusters.get(root) ?? [];
    members.push(e.id);
    clusters.set(root, members);
  }

  const pos = new Map<string, Pos>();
  const clusterList = [...clusters.values()];
  clusterList.forEach((members, ci) => {
    const angle = (2 * Math.PI * ci) / clusterList.length - Math.PI / 2;
    const cx = W / 2 + Math.cos(angle) * W * 0.28;
    const cy = H / 2 + Math.sin(angle) * H * 0.3;
    const sorted = [...members].sort();
    const n = sorted.length;
    const ringR = n <= 1 ? 0 : n <= 3 ? 62 : 92;
    sorted.forEach((id, i) => {
      const a = (2 * Math.PI * i) / n + angle;
      pos.set(id, { x: cx + Math.cos(a) * ringR, y: cy + Math.sin(a) * ringR });
    });
  });
  return pos;
}

function edgePoints(a: Pos, b: Pos) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const pad = NODE_R + 3;
  return {
    x1: a.x + ux * pad,
    y1: a.y + uy * pad,
    x2: b.x - ux * pad,
    y2: b.y - uy * pad,
  };
}

export function GraphView({
  entities,
  links,
  labels,
}: {
  entities: GraphEntityDTO[];
  links: GraphLinkDTO[];
  labels: GraphViewLabels;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const pos = useMemo(() => computeLayout(entities, links), [entities, links]);

  const confirmedCount = links.filter((l) => l.confidence === "confirmed").length;
  const selectedEntity = selected ? (entities.find((e) => e.id === selected) ?? null) : null;
  const adjacent = selected
    ? links.filter((l) => l.source === selected || l.target === selected)
    : [];
  const adjacentIds = new Set(adjacent.flatMap((l) => [l.source, l.target]));

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
        <span>
          {labels.entities}: {entities.length}
        </span>
        <span>
          — {labels.confirmedLinks}: {confirmedCount}
        </span>
        <span>
          - - {labels.probableLinks}: {links.length - confirmedCount}
        </span>
      </div>

      <div className="mt-4 border border-border/60 bg-card/20">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full"
          role="img"
          aria-label={labels.entities}
        >
          {links.map((l, i) => {
            const a = pos.get(l.source);
            const b = pos.get(l.target);
            if (!a || !b) return null;
            const p = edgePoints(a, b);
            const active = selected === l.source || selected === l.target;
            return (
              <line
                key={i}
                x1={p.x1}
                y1={p.y1}
                x2={p.x2}
                y2={p.y2}
                stroke={active ? ACTIVE_STROKE : CONFIRMED_STROKE}
                strokeWidth={active ? 1.7 : 1.1}
                strokeDasharray={l.confidence === "probable" ? "5 4" : undefined}
                opacity={selected && !active ? 0.22 : l.confidence === "probable" ? 0.8 : 0.95}
              />
            );
          })}

          {selectedEntity &&
            adjacent.map((l, i) => {
              const a = pos.get(l.source);
              const b = pos.get(l.target);
              if (!a || !b) return null;
              return (
                <text
                  key={i}
                  x={(a.x + b.x) / 2}
                  y={(a.y + b.y) / 2 - 5}
                  textAnchor="middle"
                  fontSize={9.5}
                  fill="#d4d4d8"
                  style={{ paintOrder: "stroke", stroke: "#101013", strokeWidth: 3 }}
                >
                  {l.label}
                </text>
              );
            })}

          {entities.map((e) => {
            const p = pos.get(e.id);
            if (!p) return null;
            const color = KIND_COLOR[e.kind] ?? "#8f8f98";
            const isSel = selected === e.id;
            const dim = selected !== null && !isSel && !adjacentIds.has(e.id);
            return (
              <g
                key={e.id}
                transform={`translate(${p.x} ${p.y})`}
                className="cursor-pointer"
                opacity={dim ? 0.3 : 1}
                role="button"
                tabIndex={0}
                aria-label={e.name}
                aria-pressed={isSel}
                onClick={() => setSelected(isSel ? null : e.id)}
                onKeyDown={(ev) => {
                  if (ev.key === "Enter" || ev.key === " ") {
                    ev.preventDefault();
                    setSelected(isSel ? null : e.id);
                  }
                }}
              >
                <circle
                  r={isSel ? NODE_R + 2.5 : NODE_R}
                  fill="#141417"
                  stroke={color}
                  strokeWidth={isSel ? 2.4 : 1.6}
                />
                <circle r={3.2} fill={color} />
                <text
                  y={NODE_R + 14}
                  textAnchor="middle"
                  fontSize={10}
                  fill="#cfd0d4"
                  style={{ paintOrder: "stroke", stroke: "#101013", strokeWidth: 3 }}
                >
                  {truncate(e.name)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
        <span className="flex items-center gap-2">
          <svg width="26" height="6" aria-hidden="true">
            <line x1="0" y1="3" x2="26" y2="3" stroke={CONFIRMED_STROKE} strokeWidth="1.5" />
          </svg>
          {labels.confirmedLinks}
        </span>
        <span className="flex items-center gap-2">
          <svg width="26" height="6" aria-hidden="true">
            <line
              x1="0"
              y1="3"
              x2="26"
              y2="3"
              stroke={CONFIRMED_STROKE}
              strokeWidth="1.5"
              strokeDasharray="5 4"
            />
          </svg>
          {labels.probableLinks}
        </span>
        {Object.entries(KIND_COLOR).map(([kind, color]) => (
          <span key={kind} className="flex items-center gap-2 normal-case tracking-normal">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: color }}
            />
            {kind}
          </span>
        ))}
      </div>

      {selectedEntity && (
        <section className="mt-5 border border-primary/30 bg-primary/5 p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-lg font-medium tracking-wide">
                  {selectedEntity.name}
                </h2>
                <span
                  className="border px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em]"
                  style={{
                    color: KIND_COLOR[selectedEntity.kind] ?? "#8f8f98",
                    borderColor: `${KIND_COLOR[selectedEntity.kind] ?? "#8f8f98"}55`,
                  }}
                >
                  {selectedEntity.kind}
                </span>
                {selectedEntity.years && (
                  <span className="font-mono text-[9px] text-muted-foreground">
                    {selectedEntity.years}
                  </span>
                )}
              </div>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                {selectedEntity.note}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="border border-border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              {labels.reset}
            </button>
          </div>

          {adjacent.length > 0 && (
            <div className="mt-4 border-t border-border/50 pt-3">
              <h3 className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                {labels.related}
              </h3>
              <ul className="mt-2 space-y-1.5">
                {adjacent.map((l, i) => {
                  const otherId = l.source === selectedEntity.id ? l.target : l.source;
                  const other = entities.find((e) => e.id === otherId);
                  if (!other) return null;
                  const confirmed = l.confidence === "confirmed";
                  return (
                    <li
                      key={i}
                      className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-sm"
                    >
                      <button
                        type="button"
                        onClick={() => setSelected(otherId)}
                        className="text-foreground/90 underline decoration-border underline-offset-2 transition-colors hover:text-primary"
                      >
                        {other.name}
                      </button>
                      <span className="text-xs text-muted-foreground">— {l.label}</span>
                      <span
                        className={`border px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] ${
                          confirmed
                            ? "border-emerald-500/40 text-emerald-400"
                            : "border-amber-500/40 text-amber-400"
                        }`}
                      >
                        {confirmed ? labels.confirmedLinks : labels.probableLinks}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
