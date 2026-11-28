import Link from "next/link";
import { ArrowRight, Database, FileText, Globe2, Network } from "lucide-react";
import { CATEGORIES } from "@/lib/categories";
import { LOCATIONS } from "@/lib/locations";
import { INVESTIGATIONS } from "@/lib/investigations";
import { ARTICLES } from "@/lib/articles";
import { GRAPH_ENTITIES } from "@/lib/graph";
import { dict, normalizeLocale } from "@/lib/i18n";
import { pick } from "@/lib/types";
import { cookies } from "next/headers";

export default async function HomePage() {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("da-locale")?.value);
  const t = dict(locale).ui;
  const nav = dict(locale).nav;
  const cat = dict(locale).categories;

  const activeCases = INVESTIGATIONS.filter((i) => i.status === "active").length;
  const latest = [...ARTICLES]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 3);

  const stats = [
    { label: t.markers, value: LOCATIONS.length, icon: Globe2 },
    { label: t.activeCases, value: activeCases, icon: FileText },
    { label: t.entities, value: GRAPH_ENTITIES.length, icon: Network },
    { label: t.documents, value: ARTICLES.length, icon: Database },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/70">
        <div className="grid-bg absolute inset-0" aria-hidden />
        <div
          className="absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-primary/80">
            DARK ATLAS · {dict(locale).brandTagline}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-wide sm:text-5xl lg:text-6xl">
            DARK<span className="text-primary"> ATLAS</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t.heroLead}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/atlas"
              className="group inline-flex h-11 items-center gap-2 border border-primary/50 bg-primary/15 px-6 font-mono text-xs uppercase tracking-[0.2em] transition-colors hover:bg-primary/25"
            >
              {t.heroCta}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/investigations"
              className="inline-flex h-11 items-center border border-border px-6 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {t.heroCtaSecondary}
            </Link>
          </div>

          <dl className="mt-14 grid max-w-2xl grid-cols-2 gap-px border border-border/60 bg-border/40 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-background px-4 py-4">
                <dt className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                  <s.icon className="h-3 w-3" />
                  {s.label}
                </dt>
                <dd className="mt-1.5 font-display text-2xl font-semibold">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          {t.sections}
        </h2>
        <div className="mt-5 grid gap-px border border-border/60 bg-border/40 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              href={`/atlas?cat=${c.id}`}
              className="group relative bg-background p-5 transition-colors hover:bg-card"
            >
              <div className="flex items-start justify-between">
                <span
                  className="font-mono text-[10px] tracking-[0.2em]"
                  style={{ color: c.color }}
                >
                  {c.code}
                </span>
                <span
                  className="h-2 w-2 rotate-45 border transition-transform group-hover:scale-125"
                  style={{ borderColor: c.color }}
                  aria-hidden
                />
              </div>
              <div className="mt-6 font-display text-sm font-medium tracking-wide">
                {pick(c.name, locale)}
              </div>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                {pick(c.description, locale)}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest materials */}
      <section className="border-t border-border/70 bg-card/20">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="flex items-center justify-between">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              {t.latestMaterials}
            </h2>
            <Link
              href="/archive"
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary/90 hover:text-primary"
            >
              {t.readMore} →
            </Link>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {latest.map((a) => (
              <Link
                key={a.id}
                href={`/archive/${a.slug}`}
                className="group border border-border/60 bg-background p-5 transition-colors hover:border-primary/40"
              >
                <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                  <span style={{ color: CATEGORIES.find((c) => c.id === a.category)?.color }}>
                    {cat[a.category]}
                  </span>
                  <span>·</span>
                  <span>{a.readMinutes} {t.minutes}</span>
                </div>
                <h3 className="mt-3 font-display text-base font-medium leading-snug tracking-wide group-hover:text-primary/90">
                  {pick(a.title, locale)}
                </h3>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                  {pick(a.excerpt, locale)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
