import type { Metadata } from "next";
import { cookies } from "next/headers";
import { dict, normalizeLocale } from "@/lib/i18n";
import { AiPanel } from "./ai-panel";

export const metadata: Metadata = {
  title: "AI",
};

export default async function AiPage() {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("da-locale")?.value);
  const d = dict(locale);
  const t = d.ui;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold tracking-wide">{d.nav.ai}</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{t.aiOfflineNote}</p>

      <AiPanel
        labels={{
          askAi: t.askAi,
          askPlaceholder: t.askPlaceholder,
          aiModules: t.aiModules,
          aiOfflineNote: t.aiOfflineNote,
          aiProvider: t.aiProvider,
          aiNoKeys: t.aiNoKeys,
          aiError: t.aiError,
          aiBadQuestion: t.aiBadQuestion,
          aiConfigured: t.aiConfigured,
          aiNotConfigured: t.aiNotConfigured,
          loading: t.loading,
        }}
      />

      <section className="mt-10 border-t border-border/60 pt-6">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          {t.aiModules}
        </h2>
        <p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted-foreground/80">
          {t.aiDisclaimer}
        </p>
      </section>
    </div>
  );
}
