import type { Metadata } from "next";
import { dict, normalizeLocale } from "@/lib/i18n";
import { pick } from "@/lib/types";
import { cookies } from "next/headers";
import { providerStatus } from "@/lib/ai";
import { AiConsole } from "@/components/ai/ai-console";

export const metadata: Metadata = {
  title: "AI",
};

export default async function AiPage() {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("da-locale")?.value);
  const t = dict(locale).ui;

  const providers = providerStatus().map((p) => ({
    id: p.id,
    label: p.label,
    model: p.model,
    configured: p.configured,
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold tracking-wide">{dict(locale).nav.ai}</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{t.aiOfflineNote}</p>

      <AiConsole
        providers={providers}
        labels={{
          askAi: t.askAi,
          askPlaceholder: t.askPlaceholder,
          aiProvider: t.aiProvider,
          aiModules: t.aiModules,
          aiNoKeys: t.aiNoKeys,
          aiError: t.aiError,
          moduleResearch: t.moduleResearch,
          moduleVerify: t.moduleVerify,
          moduleLinks: t.moduleLinks,
          autoProvider: t.autoProvider,
        }}
      />

      <section className="mt-10 border-t border-border/60 pt-6">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          {t.aiDisclaimer}
        </h2>
        <p className="mt-3 max-w-3xl text-xs leading-relaxed text-muted-foreground/80">
          {t.aiDisclaimer}
        </p>
        <ul className="mt-4 space-y-2 text-xs text-muted-foreground">
          {providers.map((p) => (
            <li key={p.id} className="flex flex-wrap items-baseline gap-x-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-foreground/80">
                {p.label}
              </span>
              <span className="font-mono text-[9px] text-muted-foreground/70">{p.model}</span>
              <span
                className={`font-mono text-[9px] uppercase tracking-[0.14em] ${
                  p.configured ? "text-emerald-400" : "text-muted-foreground/60"
                }`}
              >
                {p.configured ? "OK" : "—"}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
