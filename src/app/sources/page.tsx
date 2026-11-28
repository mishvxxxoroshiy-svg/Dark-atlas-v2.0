import type { Metadata } from "next";
import { dict, normalizeLocale } from "@/lib/i18n";
import { pick } from "@/lib/types";
import { cookies } from "next/headers";
import { SourcesExplorer } from "./sources-explorer";
import { EXTERNAL_APIS } from "@/lib/external-apis";

export const metadata: Metadata = {
  title: "Источники",
};

export default async function SourcesPage() {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("da-locale")?.value);
  const t = dict(locale).ui;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold tracking-wide">{dict(locale).nav.sources}</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{t.externalSearch}</p>

      <SourcesExplorer
        labels={{
          searchPlaceholder: t.searchPlaceholder,
          noResults: t.noResults,
          openOriginal: t.openOriginal,
          license: t.license,
          loading: t.loading,
          aiError: t.aiError,
          wiki: t.searchWikipedia,
          scholar: t.searchScholar,
          all: t.all,
        }}
      />

      <section className="mt-10 border-t border-border/60 pt-6">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          {t.license}
        </h2>
        <ul className="mt-4 space-y-3">
          {EXTERNAL_APIS.map((api) => (
            <li key={api.name} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
              <a
                href={api.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/90 underline decoration-border underline-offset-2 hover:text-primary"
              >
                {api.name} ↗
              </a>
              <span className="text-xs text-muted-foreground">{api.note[locale] ?? api.note.ru}</span>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/60">
                {api.license}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted-foreground/80">
          {t.aiDisclaimer}
        </p>
      </section>
    </div>
  );
}

type L = { ru: string; en: string; kk?: string };
function pickLocal(x: L, loc: ReturnType<typeof normalizeLocale>) {
  return pick(x, loc);
}
