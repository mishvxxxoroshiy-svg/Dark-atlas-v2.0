import { randomUUID } from "node:crypto";
import { db, save } from "./store";
import type { Locale } from "./types";

/**
 * Server-only multi-provider AI engine.
 *
 * Keys are read exclusively from server environment variables and are never
 * sent to the client. Without keys the engine reports an honest "no-keys"
 * state instead of simulating answers. Only free-tier models are used.
 */

export type AiProviderId = "gemini" | "groq" | "openrouter" | "cloudflare";
export type AiModule = "research" | "verify" | "links";

interface ProviderDef {
  id: AiProviderId;
  label: string;
  model: string;
  envKeys: string[];
}

const PROVIDER_DEFS: ProviderDef[] = [
  {
    id: "gemini",
    label: "Google Gemini",
    model: "gemini-2.0-flash",
    envKeys: ["GEMINI_API_KEY"],
  },
  {
    id: "groq",
    label: "Groq",
    model: "llama-3.1-8b-instant",
    envKeys: ["GROQ_API_KEY"],
  },
  {
    id: "openrouter",
    label: "OpenRouter",
    model: "meta-llama/llama-3.1-8b-instruct:free",
    envKeys: ["OPENROUTER_API_KEY"],
  },
  {
    id: "cloudflare",
    label: "Cloudflare Workers AI",
    model: "@cf/meta/llama-3.1-8b-instruct",
    envKeys: ["CLOUDFLARE_API_TOKEN", "CLOUDFLARE_ACCOUNT_ID"],
  },
];

export interface ProviderInfo {
  id: AiProviderId;
  label: string;
  model: string;
  envKeys: string[];
  configured: boolean;
}

export function providerStatus(): ProviderInfo[] {
  return PROVIDER_DEFS.map((p) => ({
    id: p.id,
    label: p.label,
    model: p.model,
    envKeys: p.envKeys,
    configured: p.envKeys.every((k) => Boolean(process.env[k])),
  }));
}

const TIMEOUT_MS = 30_000;

const SYSTEM_PROMPT = [
  "You are the DARK ATLAS research assistant for a platform that investigates historical, unsolved and anomalous cases.",
  "Rules:",
  "1. Separate documented facts from hypotheses; never present a hypothesis as fact.",
  "2. Say plainly when evidence is missing or a claim is unverified.",
  "3. Name sources, archives or researchers when you know them; do not invent citations.",
  "4. Be concise and structured; use short paragraphs or lists.",
  "5. Answer in the user's language.",
].join(" ");

const MODULE_PROMPTS: Record<AiModule, string> = {
  research:
    "The user asks a research question. Outline what is documented, what is disputed, and what remains unknown.",
  verify:
    "The user provides a claim. Assess it: what supports it, what contradicts it, and give a verdict level (confirmed / documented / disputed / unverified).",
  links:
    "The user names people, places, events or organisations. List plausible links between them and mark each link as confirmed or probable.",
};

const LANGUAGE_NAME: Record<Locale, string> = {
  ru: "Russian",
  en: "English",
  kk: "Kazakh",
};

export type AiAskResult =
  | { ok: true; answer: string; provider: AiProviderId; model: string }
  | { ok: false; reason: "no-keys" | "provider-unavailable" | "provider-error"; provider?: AiProviderId };

function buildUserPrompt(module: AiModule, question: string, locale: Locale): string {
  return `${MODULE_PROMPTS[module]}\n\nLanguage of the answer: ${LANGUAGE_NAME[locale]}.\n\nUser input:\n${question}`;
}

async function callGemini(model: string, key: string, prompt: string): Promise<string> {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: [{ role: "user", parts: [{ text: prompt }] }],
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    }
  );
  if (!res.ok) throw new Error(`gemini-${res.status}`);
  const data = (await res.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
  if (!text.trim()) throw new Error("gemini-empty");
  return text.trim();
}

async function callOpenAiCompatible(
  url: string,
  key: string,
  model: string,
  prompt: string,
  extraHeaders: Record<string, string> = {}
): Promise<string> {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
      ...extraHeaders,
    },
    body: JSON.stringify({
      model,
      temperature: 0.4,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`openai-compatible-${res.status}`);
  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const text = data.choices?.[0]?.message?.content ?? "";
  if (!text.trim()) throw new Error("openai-compatible-empty");
  return text.trim();
}

async function callCloudflare(model: string, prompt: string): Promise<string> {
  const token = process.env.CLOUDFLARE_API_TOKEN as string;
  const account = process.env.CLOUDFLARE_ACCOUNT_ID as string;
  const res = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${account}/ai/run/${model}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        max_tokens: 1024,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: prompt },
        ],
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    }
  );
  if (!res.ok) throw new Error(`cloudflare-${res.status}`);
  const data = (await res.json()) as { result?: { response?: string } };
  const text = data.result?.response ?? "";
  if (!text.trim()) throw new Error("cloudflare-empty");
  return text.trim();
}

async function callProvider(
  provider: ProviderInfo,
  module: AiModule,
  question: string,
  locale: Locale
): Promise<string> {
  const prompt = buildUserPrompt(module, question, locale);
  switch (provider.id) {
    case "gemini":
      return callGemini(provider.model, process.env.GEMINI_API_KEY as string, prompt);
    case "groq":
      return callOpenAiCompatible(
        "https://api.groq.com/openai/v1/chat/completions",
        process.env.GROQ_API_KEY as string,
        provider.model,
        prompt
      );
    case "openrouter":
      return callOpenAiCompatible(
        "https://openrouter.ai/api/v1/chat/completions",
        process.env.OPENROUTER_API_KEY as string,
        provider.model,
        prompt
      );
    case "cloudflare":
      return callCloudflare(provider.model, prompt);
  }
}

function logCall(provider: AiProviderId, module: AiModule, ok: boolean): void {
  const d = db();
  d.aiLog.push({
    id: randomUUID(),
    at: new Date().toISOString(),
    module,
    provider,
    ok,
  });
  if (d.aiLog.length > 200) d.aiLog = d.aiLog.slice(-200);
  save();
}

export async function askAI(input: {
  module: AiModule;
  question: string;
  locale: Locale;
  provider?: AiProviderId;
}): Promise<AiAskResult> {
  const available = providerStatus().filter((p) => p.configured);
  if (available.length === 0) return { ok: false, reason: "no-keys" };

  const chosen = input.provider
    ? available.find((p) => p.id === input.provider)
    : available[0];
  if (!chosen) return { ok: false, reason: "provider-unavailable" };

  try {
    const answer = await callProvider(chosen, input.module, input.question, input.locale);
    logCall(chosen.id, input.module, true);
    return { ok: true, answer, provider: chosen.id, model: chosen.model };
  } catch {
    logCall(chosen.id, input.module, false);
    return { ok: false, reason: "provider-error", provider: chosen.id };
  }
}

export function isAiModule(value: unknown): value is AiModule {
  return value === "research" || value === "verify" || value === "links";
}

export function isAiProviderId(value: unknown): value is AiProviderId {
  return (
    value === "gemini" ||
    value === "groq" ||
    value === "openrouter" ||
    value === "cloudflare"
  );
}
