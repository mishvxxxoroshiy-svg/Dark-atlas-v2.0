import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES } from "@/lib/articles";
import { INVESTIGATIONS } from "@/lib/investigations";
import { CONFIDENCE_STYLE, getCategory } from "@/lib/categories";
import { LOCATION_BY_ID } from "@/lib/locations";
import { dict, normalizeLocale } from "@/lib/i18n";
import { pick } from "@/lib/types";
import { cookies } from "next/headers";

interface Params {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const art = ARTICLES.find((a) => a.slug === slug);
  return { title: art ? pick(art.title, "ru") : "Архив" };
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("da-locale")?.value);
  const t = dict(locale).ui;

  const art = ARTICLES.find((a) => a.slug === slug);
  if (!art) notFound();

  const cat = getCategory(art.category);
  const conf = CONFIDENCE_STYLE[art.confidence];
  const locations = art.locationIds
    .map((id) => LOCATION_BY_ID.get(id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));
  const related = ARTICLES.filter((a) => a.id !== art.id && a.category === art.category).slice(0, 2);

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link
        href="/archive"
        className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
      >
        ← {t.backToArchive}
      </Link>

      <header className="mt-4">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[9px] uppercase tracking-[0.2em]">
          <span style={{ color: cat.color }}>{cat.code} · {pick(cat.name, locale)}</span>
          <span className="text-muted-foreground/50">·</span>
          <span className="text-muted-foreground">{art.date}</span>
          <span className="text-muted-foreground/50">·</span>
          <span className="text-muted-foreground">
            {art.readMinutes} {t.minutes}
          </span>
        </div>
        <h1 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-wide">
          {pick(art.title, locale)}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {pick(art.excerpt, locale)}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span
            className={`border px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] ${conf.className}`}
          >
            {pick(conf.label, locale)}
          </span>
          {art.tags.map((tag) => (
            <span
              key={tag}
              className="border border-border/60 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      <div className="mt-8 space-y-5">
        {art.blocks.map((b, i) =>
          b.kind === "h" ? (
            <h2
              key={i}
              className="border-l-2 border-primary/60 pl-3 font-display text-lg font-medium tracking-wide"
            >
              {pick(b.text, locale)}
            </h2>
          ) : (
            <p key={i} className="text-[15px] leading-relaxed text-foreground/90">
              {pick(b.text, locale)}
            </p>
          )
        )}
      </div>

      {(locations.length > 0 || art.investigationId) && (
        <section className="mt-8 border border-border/60 p-5">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            {t.related}
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {art.investigationId && (
              <RelatedCase id={art.investigationId} locale={locale} label={t.openCase ?? t.openDossier} />
            )}
            {locations.map((l) => (
              <Link
                key={l.id}
                href={`/atlas?focus=${l.id}`}
                className="border border-border bg-card/40 px-2.5 py-1.5 text-xs text-foreground/85 transition-colors hover:border-primary/40 hover:text-primary"
              >
                {pick(l.title, locale)} <span className="font-mono text-[9px] text-muted-foreground/60">{l.year}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mt-8 border-t border-border/60 pt-5">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          {t.sources}
        </h2>
        <ol className="mt-3 space-y-1.5">
          {art.sources.map((s, i) => (
            <li key={s.url} className="text-xs leading-relaxed">
              <span className="mr-2 font-mono text-muted-foreground/60">[{i + 1}]</span>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground underline decoration-border underline-offset-2 transition-colors hover:text-foreground"
              >
                {s.label} ↗
              </a>
              {s.license && (
                <span className="ml-2 font-mono text-[9px] text-muted-foreground/60">{s.license}</span>
              )}
            </li>
          ))}
        </ol>
      </section>

      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            {t.latestMaterials}
          </h2>
          <div className="mt-3 space-y-2">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/archive/${r.slug}`}
                className="block border border-border/60 bg-card/20 p-3.5 transition-colors hover:border-primary/30"
              >
                <div className="font-mono text-[8px] uppercase tracking-[0.2em] text-muted-foreground">
                  {r.date}
                </div>
                <div className="mt-1 text-sm font-medium leading-snug">{pick(r.title, locale)}</div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

function RelatedCase({
  id,
  locale,
  label,
}: {
  id: string;
  locale: ReturnType<typeof normalizeLocale>;
  label: string;
}) {
  const inv = INVESTIGATIONS_INDEX.get(id);
  if (!inv) return null;
  return (
    <Link
      href={`/investigations/${inv.slug}`}
      className="border border-primary/40 bg-primary/10 px-2.5 py-1.5 text-xs text-primary transition-colors hover:bg-primary/20"
    >
      {pick(inv.title, locale)} → {label}
    </Link>
  );
}

const INVESTIGATIONS_INDEX = new Map(INVESTIGATIONS.map((i) => [i.id, i]));
