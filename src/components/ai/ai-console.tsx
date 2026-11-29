"use client";

import { useState } from "react";
import { Loader2, Send } from "lucide-react";

export interface AiProviderDTO {
  id: string;
  label: string;
  model: string;
  configured: boolean;
}

export interface AiConsoleLabels {
  askAi: string;
  askPlaceholder: string;
  aiProvider: string;
  aiModules: string;
  aiNoKeys: string;
  aiError: string;
  moduleResearch: string;
  moduleVerify: string;
  moduleLinks: string;
  autoProvider: string;
}

type ModuleId = "research" | "verify" | "links";

interface AskOk {
  ok: true;
  answer: string;
  provider: string;
  model: string;
}
interface AskFail {
  ok: false;
  reason: "no-keys" | "provider-unavailable" | "provider-error" | "rate-limited" | "bad-question";
}

export function AiConsole({
  providers,
  labels,
}: {
  providers: AiProviderDTO[];
  labels: AiConsoleLabels;
}) {
  const anyConfigured = providers.some((p) => p.configured);
  const [module, setModule] = useState<ModuleId>("research");
  const [provider, setProvider] = useState<string>("auto");
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState<string | null>(null);
  const [meta, setMeta] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const moduleLabels: Record<ModuleId, string> = {
    research: labels.moduleResearch,
    verify: labels.moduleVerify,
    links: labels.moduleLinks,
  };

  async function submit() {
    const q = question.trim();
    if (!q || loading) return;
    setLoading(true);
    setError(null);
    setAnswer(null);
    setMeta(null);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          module,
          question: q,
          provider: provider === "auto" ? undefined : provider,
        }),
      });
      const data = (await res.json()) as AskOk | AskFail;
      if (data.ok) {
        setAnswer(data.answer);
        setMeta(`${data.provider} · ${data.model}`);
      } else if (data.reason === "no-keys") {
        setError(labels.aiNoKeys);
      } else if (data.reason === "rate-limited") {
        setError(labels.aiError);
      } else {
        setError(labels.aiError);
      }
    } catch {
      setError(labels.aiError);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-6">
      <div className="grid gap-4 lg:grid-cols-[1fr_260px]">
        <div>
          <div className="flex flex-wrap gap-1">
            {(Object.keys(moduleLabels) as ModuleId[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setModule(m)}
                className={`border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] transition-colors ${
                  module === m
                    ? "border-primary/50 bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {moduleLabels[m]}
              </button>
            ))}
          </div>

          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={labels.askPlaceholder}
            rows={4}
            maxLength={2000}
            className="mt-3 w-full resize-y border border-input bg-card/60 p-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-ring"
          />

          <div className="mt-2 flex items-center justify-between gap-3">
            <span className="font-mono text-[9px] text-muted-foreground/60">
              {question.length}/2000
            </span>
            <button
              type="button"
              onClick={submit}
              disabled={loading || question.trim().length === 0}
              className="flex items-center gap-2 border border-primary/50 bg-primary/15 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-primary transition-colors hover:bg-primary/25 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
              {labels.askAi}
            </button>
          </div>

          {error && (
            <div className="mt-4 border border-primary/30 bg-primary/5 p-4 text-sm leading-relaxed text-muted-foreground">
              {error}
            </div>
          )}
          {answer && (
            <div className="mt-4 border border-border/70 bg-card/30 p-5">
              <div className="flex items-center justify-between gap-3 border-b border-border/50 pb-2">
                <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-muted-foreground">
                  {meta}
                </span>
              </div>
              <div className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">
                {answer}
              </div>
            </div>
          )}
        </div>

        <aside className="border border-border/60 bg-card/20 p-4">
          <h3 className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
            {labels.aiProvider}
          </h3>
          <div className="mt-3 space-y-2">
            <label className="flex cursor-pointer items-center gap-2 text-xs">
              <input
                type="radio"
                name="ai-provider"
                checked={provider === "auto"}
                onChange={() => setProvider("auto")}
                className="accent-[var(--primary)]"
              />
              {labels.autoProvider}
            </label>
            {providers.map((p) => (
              <label
                key={p.id}
                className={`flex items-start gap-2 text-xs ${
                  p.configured ? "cursor-pointer" : "opacity-45"
                }`}
              >
                <input
                  type="radio"
                  name="ai-provider"
                  checked={provider === p.id}
                  onChange={() => p.configured && setProvider(p.id)}
                  disabled={!p.configured}
                  className="mt-0.5 accent-[var(--primary)]"
                />
                <span>
                  <span className="block text-foreground/90">{p.label}</span>
                  <span className="block font-mono text-[8px] uppercase tracking-[0.14em] text-muted-foreground/70">
                    {p.model} · {p.configured ? "OK" : "—"}
                  </span>
                </span>
              </label>
            ))}
          </div>

          {!anyConfigured && (
            <p className="mt-4 border-t border-border/50 pt-3 text-xs leading-relaxed text-muted-foreground">
              {labels.aiNoKeys}
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
