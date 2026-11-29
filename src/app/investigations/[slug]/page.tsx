import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CONFIDENCE_STYLE, getCategory } from "@/lib/categories";
import { INVESTIGATIONS } from "@/lib/investigations";
import { LOCATION_BY_ID } from "@/lib/locations";
import { GRAPH_ENTITY_BY_ID } from "@/lib/graph";
import { dict, normalizeLocale } from "@/lib/i18n";
import { pick } from "@/lib/types";
import { cookies } from "next/headers";

interface Params {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return INVESTIGATIONS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const inv = INVESTIGATIONS.find((i) => i.slug === slug);
  return { title: inv ? pick(inv.title, "ru") : "Досье" };
}

export default async function InvestigationPage({ params }: Params) {
  const { slug } = await params;
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("da-locale")?.value);
  const t = dict(locale).ui;

  const inv = INVESTIGATIONS.find((i) => i.slug === slug);
  if (!inv) notFound();

  const cat = getCategory(inv.category);
  const locations = inv.locationIds
    .map((id) => LOCATION_BY_ID.get(id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));
  const entities = inv.entityIds
    .map((id) => GRAPH_ENTITY_BY_ID.get(id))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  return (
    <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <Link
        href="/investigations"
        className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
      >
        ← {dict(locale).nav.investigations}
      </Link>

      <header className="corner-frame mt-4 border border-border/70 bg-card/30 p-6">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[9px] uppercase tracking-[0.22em]">
          <span style={{ color: cat.color }}>
            {cat.code} · {pick(cat.name, locale)}
          </span>
          <span className="text-muted-foreground/50">|</span>
          <span className="text-muted-foreground">{inv.period}</span>
        </div>
        <h1 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-wide">
          {pick(inv.title, locale)}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          {pick(inv.summary, locale)}
        </p>
      </header>

      {/* Facts and evidence */}
      <section className="mt-8 grid gap-5 lg:grid-cols-2">
        <div className="border border-border/60 bg-background p-5">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
            {t.facts}
          </h2>
          <ul className="mt-3 space-y-2.5">
            {inv.facts.map((f, i) => (
              <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-foreground/90">
                <span className="mt-0.5 shrink-0 text-primary/70">■</span>
                {pick(f, locale)}
              </li>
            ))}
          </ul>
        </div>
        <div className="border border-border/60 bg-background p-5">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            {t.evidence}
          </h2>
          <ul className="mt-3 space-y-2.5">
            {inv.evidence.map((f, i) => (
              <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-foreground/90">
                <span className="mt-0.5 shrink-0 text-muted-foreground/70">◆</span>
                {pick(f, locale)}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Versions */}
      <section className="mt-8">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          {t.versions}
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {inv.versions.map((v, i) => {
            const conf = CONFIDENCE_STYLE[v.confidence];
            return (
              <div
                key={i}
                className="corner-frame border border-border/60 bg-card/20 p-5 transition-colors hover:border-border"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-medium tracking-wide">
                    {pick(v.title, locale)}
                  </h3>
                  <span
                    className={`shrink-0 border px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] ${conf.className}`}
                  >
                    {pick(conf.label, locale)}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                  {pick(v.body, locale)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contradictions */}
      {inv.contradictions.length > 0 && (
        <section className="mt-8 border border-primary/25 bg-primary/5 p-5">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary/90">
            {t.contradictions}
          </h2>
          <ul className="mt-3 space-y-2">
            {inv.contradictions.map((c, i) => (
              <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-foreground/85">
                <span className="mt-0.5 shrink-0 text-primary/70">≠</span>
                {pick(c, locale)}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Timeline */}
      <section className="mt-8">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          {t.timeline}
        </h2>
        <ol className="mt-4 space-y-0 border-l border-border/70 pl-5">
          {inv.timeline.map((e, i) => (
            <li key={i} className="relative pb-5 last:pb-0">
              <span
                className="absolute -left-[26.5px] top-1 h-2 w-2 rotate-45 border border-primary/60 bg-background"
                aria-hidden
              />
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary/80">
                {e.date} · {e.kind}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-foreground/90">{pick(e.text, locale)}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Locations and entities */}
      <section className="mt-8 grid gap-5 lg:grid-cols-2">
        {locations.length > 0 && (
          <div className="border border-border/60 p-5">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              {t.locations}
            </h2>
            <div className="mt-3 space-y-1.5">
              {locations.map((l) => (
                <Link
                  key={l.id}
                  href={`/atlas?focus=${l.id}`}
                  className="flex items-baseline justify-between gap-3 text-sm text-foreground/85 transition-colors hover:text-primary"
                >
                  <span>{pick(l.title, locale)}</span>
                  <span className="font-mono text-[9px] text-muted-foreground/70">{l.year}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
        {entities.length > 0 && (
          <div className="border border-border/60 p-5">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              {t.entities}
            </h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {entities.map((e) => (
                <span
                  key={e.id}
                  className="border border-border bg-card/40 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground"
                >
                  {pick(e.name, locale)}
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Sources */}
      <section className="mt-8 border-t border-border/60 pt-5">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          {t.sources}
        </h2>
        <ol className="mt-3 space-y-1.5">
          {inv.sources.map((s, i) => (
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
              {s.license && <span className="ml-2 font-mono text-[9px] text-muted-foreground/60">{s.license}</span>}
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
