import type { Metadata } from "next";
import { AtlasMap } from "@/components/atlas/atlas-map";
import { dict, normalizeLocale } from "@/lib/i18n";
import { cookies } from "next/headers";

export const metadata: Metadata = {
  title: "Атлас",
};

export default async function AtlasPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("da-locale")?.value);
  const m = dict(locale).map;

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-wide">{m.title}</h1>
          <p className="mt-1 text-xs text-muted-foreground">{m.subtitle}</p>
        </div>
        <div className="hidden font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground/60 sm:block">
          DARK ATLAS · GEO
        </div>
      </div>
      <AtlasMap initialCategory={cat} />
    </div>
  );
}
