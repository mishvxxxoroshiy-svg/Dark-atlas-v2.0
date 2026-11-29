"use client";

import { useState } from "react";
import { pick, type Locale } from "@/lib/types";
import type { AiModule } from "@/lib/ai";

export interface ProviderInfo {
  id: string;
  label: string;
  model: string;
  configured: boolean;
}

export interface AiConsoleLabels {
  askAi: string;
  askPlaceholder: string;
  aiProvider: string;
  aiNoKeys: string;
  aiError: string;
  auto: string;
  loading: string;
  responseFrom: string;
}

export function AiConsole({
  locale,
  modules,
  providers,
  labels,
}: {
  locale: Locale;
  modules: AiModule[];
  providers: ProviderInfo[];
  labels: AiConsoleLabels;
}) {
  const active = providers.filter((p) => p.configured);
  const [moduleId, setModuleId] = useState(modules[0]?.id ?? "verify");
  const [input, setInput] = useState("");
  const [provider, setProvider] = useState("auto");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ answer?: string; provider?: string; error?: "no-keys" | "provider-error" } | null>(null);

  const mod = modules.find((m) => m.id === moduleId) ?? modules[0];

  async function ask() {
    if (busy || input.trim().length < 3) return;
    setBusy(true);
    setResult(null);
    try {
      const res = await fetch("/api/ai/ask", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ module: moduleId, input, provider }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        answer?: string;
        provider?: string;
        reason?: string;
      };
      if (res.ok && data.answer) {
        setResult({ answer: data.answer, provider: data.provider });
      } else if (data.reason === "no-keys") {
        setResult({ error: "no-keys" });
      } else {
        setResult({ error: "provider-error" });
      }
    } catch {
      setResult({ error: "provider-error" });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-6 grid gap-5 lg:grid-cols-[280px_1fr]">
      {/* Module picker */}
      <aside className="space-y-2">
        {modules.map((m) => {
          const isOn = m.id === moduleId;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setModuleId(m.id)}
              aria-pressed={isOn}
              className={`block w-full border p-3 text-left transition-colors ${
                isOn
                  ? "border-primary/60 bg-primary/10"
                  : "border-border/60 bg-card/20 hover:border-border hover:bg-card/40"
              }`}
            >
              <span className={`font-mono text-[10px] uppercase tracking-[0.18em] ${isOn ? "text-primary" : "text-foreground/85"}`}>
                {pick(m.label, locale)}
              </span>
              <span className="mt-1 block text-[11px] leading-relaxed text-muted-foreground">
                {pick(m.hint, locale)}
              </span>
            </button>
          );
        })}
      </aside>

      {/* Console */}
      <div className="corner-frame border border-border/70 bg-card/20 p-5">
        <label className="block font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground" htmlFor="ai-input">
          {pick(mod?.label ?? modules[0]!.label, locale)}
        </label>
        <textarea
          id="ai-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={labels.askPlaceholder}
          rows={4}
          maxLength={1200}
          className="mt-2 w-full resize-y border border-border/70 bg-background p-3 text-sm leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-primary/50"
        />

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={ask}
            disabled={busy || input.trim().length < 3}
            className="border border-primary/60 bg-primary/15 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-primary transition-colors hover:bg-primary/25 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {busy ? labels.loading : labels.askAi}
          </button>

          {active.length > 0 ? (
            <label className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
              {labels.aiProvider}
              <select
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
                className="border border-border/70 bg-background px-2 py-1.5 font-mono text-[10px] tracking-[0.1em] text-foreground outline-none"
              >
                <option value="auto">{labels.auto}</option>
                {active.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <span className="border border-amber-500/40 bg-amber-500/10 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-amber-300">
              {labels.aiNoKeys}
            </span>
          )}
        </div>

        {result && (
          <div className="mt-5 border-t border-border/60 pt-4">
            {result.error === "no-keys" && (
              <p className="text-sm leading-relaxed text-amber-300">{labels.aiNoKeys}</p>
            )}
            {result.error === "provider-error" && (
              <p className="text-sm leading-relaxed text-red-400">{labels.aiError}</p>
            )}
            {result.answer && (
              <>
                {result.provider && (
                  <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground/70">
                    {labels.responseFrom}: {providers.find((p) => p.id === result.provider)?.label ?? result.provider}
                  </p>
                )}
                <div className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">
                  {result.answer}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
