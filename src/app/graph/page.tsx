import type { Metadata } from "next";
import { dict, normalizeLocale } from "@/lib/i18n";
import { pick } from "@/lib/types";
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

  const entities = GRAPH_ENTITIES.map((e) => ({
    id: e.id,
    kind: e.kind,
    name: pick(e.name, locale),
    note: pick(e.note, locale),
    years: e.years,
  }));

  const links = GRAPH_LINKS.map((l) => ({
    source: l.source,
    target: l.target,
    label: pick(l.label, locale),
    confidence: l.confidence,
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold tracking-wide">
        {dict(locale).nav.graph}
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{t.graphLegend}</p>

      <GraphView
        entities={entities}
        links={links}
        labels={{
          confirmedLinks: t.confirmedLinks,
          probableLinks: t.probableLinks,
          entities: t.entities,
          related: t.related,
          reset: t.reset,
        }}
      />
    </div>
  );
}
