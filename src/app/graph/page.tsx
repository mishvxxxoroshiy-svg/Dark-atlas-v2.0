import type { Metadata } from "next";
import { dict, normalizeLocale } from "@/lib/i18n";
import { cookies } from "next/headers";
import { GRAPH_ENTITIES, GRAPH_LINKS } from "@/lib/graph";
import { GraphView } from "@/components/graph/graph-view";

export const metadata: Metadata = {
  title: "Граф связей",
};

export default async function GraphPage() {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("da-locale")?.value);
  const t = dict(locale).ui;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h1 className="font-display text-3xl font-semibold tracking-wide">{dict(locale).nav.graph}</h1>
        <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground/70">
          {t.markers}: {GRAPH_ENTITIES.length} · {t.connections}: {GRAPH_LINKS.length}
        </div>
      </div>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{t.graphLead}</p>

      <div className="mt-6">
        <GraphView />
      </div>
    </div>
  );
}
