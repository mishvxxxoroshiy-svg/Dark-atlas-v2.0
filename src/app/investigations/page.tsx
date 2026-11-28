import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, CONFIDENCE_STYLE, getCategory } from "@/lib/categories";
import { INVESTIGATIONS } from "@/lib/investigations";
import { dict, normalizeLocale } from "@/lib/i18n";
import { pick } from "@/lib/types";
import { cookies } from "next/headers";

export const metadata: Metadata = {
  title: "Расследования",
};

export default async function InvestigationsPage() {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("da-locale")?.value);
  const t = dict(locale).ui;

  const statusLabel: Record<string, string> = {
    active: t.caseActive,
    cold: t.caseCold,
    resolved: t.caseResolved,
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold tracking-wide">
        {dict(locale).nav.investigations}
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{t.casesLead}</p>

      <div className="mt-8 space-y-6">
        {INVESTIGATIONS.map((inv) => {
          const cat = getCategory(inv.category);
          return (
            <article
              key={inv.id}
              className="corner-frame group relative border border-border/70 bg-card/30 p-5 transition-colors hover:border-primary/30 sm:p-6"
            >
              <div className="flex flex-wrap items-center gap-2 font-mono text-[9px] uppercase tracking-[0.22em]">
                <span style={{ color: cat.color }}>
                  {cat.code} · {pick(cat.name, locale)}
                </span>
                <span className="text-muted-foreground/50">|</span>
                <span className="text-muted-foreground">{inv.period}</span>
                <span className="text-muted-foreground/50">|</span>
                <span
                  className={
                    inv.status === "active"
                      ? "text-primary"
                      : inv.status === "resolved"
                        ? "text-emerald-400/80"
                        : "text-muted-foreground"
                  }
                >
                  {statusLabel[inv.status]}
                </span>
              </div>

              <h2 className="mt-3 font-display text-xl font-medium leading-snug tracking-wide">
                <Link href={`/investigations/${inv.slug}`} className="hover:text-primary/90">
                  {pick(inv.title, locale)}
                </Link>
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                {pick(inv.summary, locale)}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/50 pt-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                  {t.facts}: <span className="text-foreground">{inv.facts.length}</span>
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                  {t.versions}: <span className="text-foreground">{inv.versions.length}</span>
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                  {t.evidence}: <span className="text-foreground">{inv.evidence.length}</span>
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                  {t.sources}: <span className="text-foreground">{inv.sources.length}</span>
                </span>
                <Link
                  href={`/investigations/${inv.slug}`}
                  className="ml-auto font-mono text-[10px] uppercase tracking-[0.2em] text-primary/90 transition-colors hover:text-primary"
                >
                  {t.openCase} →
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
