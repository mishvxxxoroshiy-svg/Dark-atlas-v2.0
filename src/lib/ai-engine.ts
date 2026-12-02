/**
 * Server-side multi-provider AI engine.
 *
 * Rules enforced here:
 *  - Keys live ONLY in server environment variables; they are never sent to the
 *    browser or logged. The provider status exposed to the client is boolean.
 *  - Only free-tier models are used.
 *  - Without any configured key the engine reports an honest "no keys" state
 *    instead of simulating answers.
 */

export type AiProviderId = "gemini" | "groq" | "openrouter" | "cloudflare";

export interface AiProvider {
  id: AiProviderId;
  name: string;
  model: string;
  docsUrl: string;
  /** Server env variables required to enable this provider. */
  envKeys: string[];
  run: (question: string, langName: string) => Promise<string>;
}

const SYSTEM_PROMPT = (langName: string) =>
  [
    "You are the research assistant of DARK ATLAS, a platform that separates documented facts from hypotheses.",
    "Rules: answer in " + langName + "; distinguish facts from versions explicitly;",
    "mark anything unverified; never invent sources or quotes; be concise and concrete.",
  ].join(" ");

async function fetchJson(url: string, init: RequestInit): Promise<unknown> {
  const res = await fetch(url, { ...init, signal: AbortSignal.timeout(30_000) });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`provider ${res.status}: ${detail.slice(0, 200)}`);
  }
  return res.json();
}

function firstString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value : null;
}

export const AI_PROVIDERS: AiProvider[] = [
  {
    id: "gemini",
    name: "Google Gemini",
    model: "gemini-flash-latest",
    docsUrl: "https://ai.google.dev/pricing",
    envKeys: ["GEMINI_API_KEY"],
    run: async (question, langName) => {
      const key = process.env.GEMINI_API_KEY;
      if (!key) throw new Error("no-key");
      const data = (await fetchJson(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent",
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-goog-api-key": key },
          body: JSON.stringify({
            contents: [{ parts: [{ text: question }] }],
            systemInstruction: { parts: [{ text: SYSTEM_PROMPT(langName) }] },
          }),
        }
      )) as {
        candidates?: { content?: { parts?: { text?: string }[] } }[];
      };
      const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
      return firstString(text) ?? (() => { throw new Error("empty-answer"); })();
    },
  },
  {
    id: "groq",
    name: "Groq",
    model: "llama-3.3-70b-versatile",
    docsUrl: "https://console.groq.com/docs/models",
    envKeys: ["GROQ_API_KEY"],
    run: async (question, langName) => {
      const key = process.env.GROQ_API_KEY;
      if (!key) throw new Error("no-key");
      const data = (await fetchJson("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: SYSTEM_PROMPT(langName) },
            { role: "user", content: question },
          ],
        }),
      })) as { choices?: { message?: { content?: string } }[] };
      return (
        firstString(data.choices?.[0]?.message?.content) ??
        (() => { throw new Error("empty-answer"); })()
      );
    },
  },
  {
    id: "openrouter",
    name: "OpenRouter",
    model: "meta-llama/llama-3.3-70b-instruct:free",
    docsUrl: "https://openrouter.ai/models?max_price=0",
    envKeys: ["OPENROUTER_API_KEY"],
    run: async (question, langName) => {
      const key = process.env.OPENROUTER_API_KEY;
      if (!key) throw new Error("no-key");
      const data = (await fetchJson("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${key}`,
          "X-Title": "Dark Atlas",
        },
        body: JSON.stringify({
          model: "meta-llama/llama-3.3-70b-instruct:free",
          messages: [
            { role: "system", content: SYSTEM_PROMPT(langName) },
            { role: "user", content: question },
          ],
        }),
      })) as { choices?: { message?: { content?: string } }[] };
      return (
        firstString(data.choices?.[0]?.message?.content) ??
        (() => { throw new Error("empty-answer"); })()
      );
    },
  },
  {
    id: "cloudflare",
    name: "Cloudflare Workers AI",
    model: "@cf/meta/llama-3.1-8b-instruct",
    docsUrl: "https://developers.cloudflare.com/workers-ai/platform/pricing/",
    envKeys: ["CLOUDFLARE_ACCOUNT_ID", "CLOUDFLARE_API_TOKEN"],
    run: async (question, langName) => {
      const account = process.env.CLOUDFLARE_ACCOUNT_ID;
      const token = process.env.CLOUDFLARE_API_TOKEN;
      if (!account || !token) throw new Error("no-key");
      const data = (await fetchJson(
        `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(account)}/ai/run/@cf/meta/llama-3.1-8b-instruct`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify({
            max_tokens: 1024,
            messages: [
              { role: "system", content: SYSTEM_PROMPT(langName) },
              { role: "user", content: question },
            ],
          }),
        }
      )) as { result?: { response?: string } };
      return firstString(data.result?.response) ?? (() => { throw new Error("empty-answer"); })();
    },
  },
];

export interface ProviderStatus {
  id: AiProviderId;
  name: string;
  model: string;
  docsUrl: string;
  configured: boolean;
}

export function providerStatus(): ProviderStatus[] {
  return AI_PROVIDERS.map((p) => ({
    id: p.id,
    name: p.name,
    model: p.model,
    docsUrl: p.docsUrl,
    configured: p.envKeys.every((k) => Boolean(process.env[k])),
  }));
}

export type AskResult =
  | { ok: true; provider: string; answer: string }
  | { ok: false; reason: "bad-question" | "no-keys" | "all-failed"; message: string };

const LANG_NAMES: Record<string, string> = { ru: "Russian", en: "English", kk: "Kazakh (if the model supports it, otherwise Russian)" };

export async function askAi(question: string, locale: string): Promise<AskResult> {
  const q = question.trim();
  if (q.length < 4 || q.length > 2000) {
    return { ok: false, reason: "bad-question", message: "bad-question" };
  }

  const ready = AI_PROVIDERS.filter((p) => p.envKeys.every((k) => Boolean(process.env[k])));
  if (ready.length === 0) {
    return { ok: false, reason: "no-keys", message: "no-keys" };
  }

  const langName = LANG_NAMES[locale] ?? LANG_NAMES.ru;
  const errors: string[] = [];
  for (const provider of ready) {
    try {
      const answer = await provider.run(q, langName);
      return { ok: true, provider: provider.name, answer };
    } catch (err) {
      errors.push(`${provider.name}: ${err instanceof Error ? err.message : "failed"}`);
    }
  }
  return { ok: false, reason: "all-failed", message: errors.join(" | ").slice(0, 500) };
}
