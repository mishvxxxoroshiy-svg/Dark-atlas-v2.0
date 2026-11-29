import { dict, normalizeLocale } from "@/lib/i18n";
import { cookies } from "next/headers";
import Link from "next/link";

export async function SiteFooter() {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("da-locale")?.value);
  const t = dict(locale).ui;
  const nav = dict(locale).nav;

  return (
    <footer className="border-t border-border/70 bg-card/30">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <div className="font-display text-sm font-semibold tracking-[0.22em]">
            DARK ATLAS
          </div>
          <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted-foreground">
            {t.aiDisclaimer}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs md:col-span-2 md:grid-cols-3">
          <div className="flex flex-col gap-2">
            <Link href="/atlas" className="text-muted-foreground hover:text-foreground">
              {nav.atlas}
            </Link>
            <Link href="/archive" className="text-muted-foreground hover:text-foreground">
              {nav.archive}
            </Link>
            <Link href="/investigations" className="text-muted-foreground hover:text-foreground">
              {nav.investigations}
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <Link href="/graph" className="text-muted-foreground hover:text-foreground">
              {nav.graph}
            </Link>
            <Link href="/forum" className="text-muted-foreground hover:text-foreground">
              {nav.community}
            </Link>
            <Link href="/ai" className="text-muted-foreground hover:text-foreground">
              {nav.ai}
            </Link>
          </div>
          <div className="flex flex-col gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground/70">
            <span>Facts ≠ theories</span>
            <span>Sources first</span>
            <span>ru · en · kk</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
