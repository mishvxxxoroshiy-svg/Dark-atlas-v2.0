"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, CircleDashed, Loader2, Send } from "lucide-react";

interface ProviderInfo {
  id: string;
  name: string;
  model: string;
  docsUrl: string;
  configured: boolean;
}

interface Labels {
  askAi: string;
  askPlaceholder: string;
  aiOfflineNote: string;
  aiProvider: string;
  aiNoKeys: string;
  aiError: string;
  aiBadQuestion: string;
  aiConfigured: string;
  aiNotConfigured: string;
  loading: string;
}

export function AiPanel({ labels, locale }: { labels: Labels; locale: string }) {
  const [providers, setProviders] = useState<ProviderInfo[] | null>(null);
  const [anyReady, setAnyReady] = useState(false);
  const [statusError, setStatusError] = useState(false);
  const [question, setQuestion] = useState("");
  const [asking, setAsking] = useState(false);
  const [answer, setAnswer] = useState<{ provider: string; text: string } | null>(null);
  const [askError, setAskError] = useState<"no-keys" | "bad-question" | "all-failed" | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/ai/status", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("status"))))
      .then((data: { ok: boolean; providers: ProviderInfo[] }) => {
        setProviders(data.providers);
        setAnyReady(data.ok);
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatusError(true);
      });
    return () => controller.abort();
  }, []);

  async function submit() {
    const q = question.trim();
    if (q.length < 4 || asking) return;
    setAsking(true);
    setAskError(null);
    setAnswer(null);
    try {
      const res = await fetch("/api/ai/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, locale }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        provider?: string;
        answer?: string;
        reason?: "no-keys" | "bad-question" | "all-failed";
      };
      if (data.ok && data.provider && data.answer) {
        setAnswer({ provider: data.provider, text: data.answer });
      } else {
        setAskError(data.reason ?? "all-failed");
      }
    } catch {
      setAskError("all-failed");
    } finally {
      setAsking(false);
    }
  }

  const charCount = question.trim().length;
  const canAsk = anyReady && !asking && charCount >= 4 && charCount <= 2000;

  return (
    <div className="mt-8 space-y-8">
      <section>
        <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          {labels.aiProvider}
        </h2>
        {statusError ? (
          <p className="mt-4 border border-primary/30 bg-primary/5 p-4 text-xs text-muted-foreground">
            {labels.aiError}
          </p>
        ) : (
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {(providers ?? []).map((p) => (
              <li key={p.id} className="border border-border/60 bg-card/20 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-foreground">{p.name}</span>
                  <span
                    className={`flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] ${
                      p.configured ? "text-emerald-500" : "text-muted-foreground/60"
                    }`}
                  >
                    {p.configured ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <CircleDashed className="h-3.5 w-3.5" />
                    )}
                    {p.configured ? labels.aiConfigured : labels.aiNotConfigured}
                  </span>
                </div>
                <div className="mt-1 font-mono text-[10px] text-muted-foreground">{p.model}</div>
                <a
                  href={p.docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-xs text-muted-foreground underline decoration-border underline-offset-2 hover:text-primary"
                >
                  docs ↗
                </a>
              </li>
            ))}
            {providers === null && (
              <li className="flex items-center gap-2 border border-dashed border-border/60 p-3.5 text-xs text-muted-foreground">
                <Loader2 className="h-3.5 w-3.5 animate-spin" /> {labels.loading}
              </li>
            )}
          </ul>
        )}
        {!anyReady && providers !== null && (
          <p className="mt-4 max-w-2xl text-xs leading-relaxed text-muted-foreground">
            {labels.aiNoKeys}
          </p>
        )}
        <p className="mt-3 max-w-2xl text-xs text-muted-foreground/80">{labels.aiOfflineNote}</p>
      </section>

      <section className="border-t border-border/60 pt-6">
        <label htmlFor="ai-question" className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          {labels.askAi}
        </label>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <textarea
            id="ai-question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={labels.askPlaceholder}
            rows={3}
            maxLength={2000}
            className="min-h-[80px] flex-1 resize-y border border-input bg-card/60 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-ring"
          />
          <button
            type="button"
            onClick={submit}
            disabled={!canAsk}
            className="inline-flex h-11 items-center justify-center gap-2 border border-primary/40 bg-primary/10 px-5 font-mono text-[10px] uppercase tracking-[0.2em] text-primary transition-colors hover:bg-primary/20 disabled:cursor-not-allowed disabled:opacity-40 sm:self-start"
          >
            {asking ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
            {labels.askAi}
          </button>
        </div>
        <div className="mt-1.5 text-right font-mono text-[9px] text-muted-foreground/60">{charCount}/2000</div>

        {askError === "bad-question" && (
          <p className="mt-3 border border-primary/30 bg-primary/5 p-4 text-xs text-muted-foreground">
            {labels.aiBadQuestion}
          </p>
        )}
        {askError === "no-keys" && (
          <p className="mt-3 border border-primary/30 bg-primary/5 p-4 text-xs text-muted-foreground">
            {labels.aiNoKeys}
          </p>
        )}
        {(askError === "all-failed" || statusError) && (
          <p className="mt-3 border border-primary/30 bg-primary/5 p-4 text-xs text-muted-foreground">
            {labels.aiError}
          </p>
        )}

        {answer && (
          <div className="mt-4 border border-border/60 bg-card/20 p-4">
            <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
              {answer.provider}
            </div>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-foreground">{answer.text}</p>
          </div>
        )}
      </section>
    </div>
  );
}
