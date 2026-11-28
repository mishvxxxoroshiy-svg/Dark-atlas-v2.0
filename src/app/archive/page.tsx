import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES } from "@/lib/articles";
import { CATEGORIES, CONFIDENCE_STYLE, getCategory } from "@/lib/categories";
import { dict, normalizeLocale } from "@/lib/i18n";
import { pick } from "@/lib/types";
import { cookies } from "next/headers";

export const metadata: Metadata = {
  title: "Архив",
};

export default async function ArchivePage() {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("da-locale")?.value);
  const t = dict(locale).ui;

  const sorted = [...ARTICLES].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold tracking-wide">{dict(locale).nav.archive}</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{t.archiveLead}</p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {sorted.map((a) => {
          const cat = getCategory(a.category);
          const conf = CONFIDENCE_STYLE[a.confidence];
          return (
            <article
              key={a.id}
              className="corner-frame group border border-border/70 bg-card/30 p-5 transition-colors hover:border-primary/30"
            >
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[9px] uppercase tracking-[0.2em]">
                <span style={{ color: cat.color }}>{pick(cat.name, locale)}</span>
                <span className="text-muted-foreground/50">·</span>
                <span className="text-muted-foreground">{a.date}</span>
                <span className="text-muted-foreground/50">·</span>
                <span className="text-muted-foreground">
                  {a.readMinutes} {t.minutes}
                </span>
              </div>
              <h2 className="mt-3 font-display text-lg font-medium leading-snug tracking-wide">
                <Link href={`/archive/${a.slug}`} className="hover:text-primary/90">
                  {pick(a.title, locale)}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {pick(a.excerpt, locale)}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border/50 pt-3">
                <span
                  className={`border px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] ${conf.className}`}
                >
                  {pick(conf.label, locale)}
                </span>
                {a.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-border/60 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
                <Link
                  href={`/archive/${a.slug}`}
                  className="ml-auto font-mono text-[10px] uppercase tracking-[0.2em] text-primary/90 hover:text-primary"
                >
                  {t.readMore} →
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-10 border-t border-border/50 pt-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground/60">
        {t.countArticles}: {ARTICLES.length} · {t.categories}: {CATEGORIES.length}
      </div>
    </div>
  );
}
