import type { Metadata } from "next";
import { cookies } from "next/headers";
import { dict, normalizeLocale } from "@/lib/i18n";
import { GraphView } from "@/components/graph/graph-view";
import type { EntityKind } from "@/lib/types";

export const metadata: Metadata = {
  title: "Граф связей — DARK ATLAS",
};

export default async function GraphPage() {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("da-locale")?.value);
  const t = dict(locale).ui;

  const kinds: Record<EntityKind, string> = {
    person: t.kindPerson,
    org: t.kindOrg,
    place: t.kindPlace,
    event: t.kindEvent,
    document: t.kindDocument,
    investigation: t.kindInvestigation,
    location: t.kindLocation,
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold tracking-wide">{dict(locale).nav.graph}</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{t.graphLead}</p>
      <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground/70">
        {t.graphLegend}
      </p>

      <GraphView
        locale={locale}
        labels={{
          kinds,
          confirmedLinks: t.confirmedLinks,
          probableLinks: t.probableLinks,
          connections: t.connections,
          probableShort: t.probableShort,
          selectHint: t.selectHint,
          openCase: t.openCase,
        }}
      />
    </div>
  );
}
