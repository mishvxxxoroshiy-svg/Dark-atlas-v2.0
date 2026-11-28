import Link from "next/link";
import { Crosshair, Menu, X } from "lucide-react";
import { AuthMenu } from "@/components/auth-menu";
import { LanguageSwitcher } from "@/components/language-switcher";
import { MobileNav } from "@/components/mobile-nav";
import { dict } from "@/lib/i18n";
import { normalizeLocale } from "@/lib/i18n";
import { cookies } from "next/headers";

export async function SiteHeader() {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("da-locale")?.value);
  const nav = dict(locale).nav;
  const brand = dict(locale).brandTagline;

  const links = [
    { href: "/atlas", label: nav.atlas },
    { href: "/investigations", label: nav.investigations },
    { href: "/archive", label: nav.archive },
    { href: "/graph", label: nav.sources === "Дереккөздер" ? "Граф" : "Graph" },
    { href: "/forum", label: nav.community },
    { href: "/ai", label: nav.ai },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="DARK ATLAS">
          <span className="flex h-8 w-8 items-center justify-center border border-primary/50 bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
            <Crosshair className="h-4.5 w-4.5" strokeWidth={1.5} />
          </span>
          <span className="leading-none">
            <span className="block font-display text-[15px] font-semibold tracking-[0.22em] text-foreground">
              DARK ATLAS
            </span>
            <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
              {brand}
            </span>
          </span>
        </Link>

        <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Основная навигация">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <LanguageSwitcher />
          <AuthMenu />
          <MobileNav links={links} />
        </div>
      </div>
      <div className="h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
    </header>
  );
}
