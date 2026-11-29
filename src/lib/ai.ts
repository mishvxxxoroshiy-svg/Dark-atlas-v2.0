import { randomBytes } from "node:crypto";
import { db, save } from "./store";
import type { LocalizedText } from "./types";

/**
 * Server-side AI engine. Provider keys live only in server environment
 * variables and are never sent to the client: the status endpoint reports
 * booleans, the ask endpoint proxies the request. Without keys the platform
 * stays fully functional — the console honestly reports that answers are
 * unavailable instead of imitating them.
 */

export type AiProviderId = "gemini" | "groq" | "openrouter" | "cloudflare";

interface ProviderDef {
  id: AiProviderId;
  label: string;
  model: string;
  /** Server-side env var names; values are never exposed. */
  keys: string[];
}

const PROVIDERS: ProviderDef[] = [
  { id: "gemini", label: "Google Gemini", model: "gemini-2.0-flash", keys: ["GOOGLE_GENERATIVE_AI_API_KEY"] },
  { id: "groq", label: "Groq", model: "llama-3.3-70b-versatile", keys: ["GROQ_API_KEY"] },
  { id: "openrouter", label: "OpenRouter", model: "meta-llama/llama-3.3-70b-instruct:free", keys: ["OPENROUTER_API_KEY"] },
  { id: "cloudflare", label: "Cloudflare Workers AI", model: "@cf/meta/llama-3.1-8b-instruct", keys: ["CLOUDFLARE_ACCOUNT_ID", "CLOUDFLARE_API_TOKEN"] },
];

export interface AiProviderStatus {
  id: AiProviderId;
  label: string;
  model: string;
  configured: boolean;
  missing: string[];
}

export function aiProviderStatus(): AiProviderStatus[] {
  return PROVIDERS.map((p) => {
    const missing = p.keys.filter((k) => !process.env[k]);
    return { id: p.id, label: p.label, model: p.model, configured: missing.length === 0, missing };
  });
}

export function anyProviderConfigured(): boolean {
  return aiProviderStatus().some((p) => p.configured);
}

const SYSTEM_PROMPT = [
  "Ты — исследовательский ассистент платформы DARK ATLAS (расследования, архив, история).",
  "Правила: отделяй документированные факты от версий; каждое неподтверждённое утверждение помечай как «предположение» или «не подтверждено».",
  "Не выдумывай источники, ссылки, цитаты и даты: если не уверен — прямо скажи, что это нужно проверить.",
  "Отвечай на языке вопроса пользователя. Пиши сжато, структурой: факты → версии → что неясно.",
].join(" ");

export interface AiModule {
  id: string;
  label: LocalizedText;
  hint: LocalizedText;
  prompt: (input: string) => string;
}

export const AI_MODULES: AiModule[] = [
  {
    id: "verify",
    label: { ru: "Проверка утверждения", en: "Claim verification" },
    hint: {
      ru: "Разберите утверждение: что подтверждено, что спорно, какая проверка нужна.",
      en: "Break a claim down: what is confirmed, disputed, and how to check it.",
    },
    prompt: (input) =>
      `Проверь следующее утверждение как исследователь. Укажи: 1) что в нём подтверждается известными данными; 2) что спорно или не подтверждено; 3) какие документы или архивы могли бы это проверить. Утверждение: «${input}»`,
  },
  {
    id: "dossier",
    label: { ru: "Краткое досье", en: "Short dossier" },
    hint: {
      ru: "Структурированная справка: суть, ключевые факты, открытые вопросы.",
      en: "A structured brief: core, key facts, open questions.",
    },
    prompt: (input) =>
      `Составь краткое исследовательское досье по теме: суть в двух предложениях; ключевые подтверждённые факты списком; отдельным списком — версии и предположения с пометкой; в конце — открытые вопросы. Тема: «${input}»`,
  },
  {
    id: "timeline",
    label: { ru: "Хронология", en: "Timeline" },
    hint: {
      ru: "Восстановите порядок событий; неточные даты помечаются.",
      en: "Reconstruct the sequence of events; uncertain dates are flagged.",
    },
    prompt: (input) =>
      `Построй хронологию событий по теме в виде датированного списка «дата — событие». Если дата точно не известна, напиши «ок. …» и пометь «требует проверки». Тема: «${input}»`,
  },
  {
    id: "sources",
    label: { ru: "Где искать источники", en: "Where to look" },
    hint: {
      ru: "Типы документов, архивы, поисковые запросы — без выдуманных ссылок.",
      en: "Document types, archives, search queries — no invented links.",
    },
    prompt: (input) =>
      `Подскажи, где искать источники по теме: типы документов, конкретные архивы и фонды, книги, поисковые запросы для Wikipedia/Crossref/OpenAlex/Internet Archive. Не выдумывай URL: давай названия и запросы, по которым источник реально найти. Тема: «${input}»`,
  },
  {
    id: "links",
    label: { ru: "Возможные связи", en: "Possible links" },
    hint: {
      ru: "Гипотезы связей между участниками: каждая помечается как подтверждено/предположение.",
      en: "Hypotheses about connections: each marked confirmed/probable.",
    },
    prompt: (input) =>
      `Перечисли возможные связи между упомянутыми людьми, организациями и местами. Для каждой связи укажи её тип и статус: «подтверждено документами» или «предположение» — с коротким объяснением почему. Участники: «${input}»`,
  },
];

export function aiModuleById(id: string): AiModule | undefined {
  return AI_MODULES.find((m) => m.id === id);
}

export interface AiAnswer {
  ok: boolean;
  answer?: string;
  provider?: AiProviderId;
  model?: string;
  reason?: "no-keys" | "provider-error" | "bad-request";
}

const TIMEOUT_MS = 30_000;

async function callProvider(p: ProviderDef, system: string, user: string): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    if (p.id === "gemini") {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${p.model}:generateContent`,
        {
          method: "POST",
          signal: controller.signal,
          headers: { "content-type": "application/json", "x-goog-api-key": process.env.GOOGLE_GENERATIVE_AI_API_KEY! },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: system }] },
            contents: [{ role: "user", parts: [{ text: user }] }],
            generationConfig: { temperature: 0.4, maxOutputTokens: 1024 },
          }),
        }
      );
      if (!res.ok) throw new Error(`gemini ${res.status}`);
      const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
      const text = data.candidates?.[0]?.content?.parts?.map((x) => x.text ?? "").join("").trim();
      if (!text) throw new Error("gemini empty");
      return text;
    }

    if (p.id === "groq" || p.id === "openrouter") {
      const endpoint =
        p.id === "groq"
          ? "https://api.groq.com/openai/v1/chat/completions"
          : "https://openrouter.ai/api/v1/chat/completions";
      const res = await fetch(endpoint, {
        method: "POST",
        signal: controller.signal,
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${p.id === "groq" ? process.env.GROQ_API_KEY : process.env.OPENROUTER_API_KEY}`,
        },
        body: JSON.stringify({
          model: p.model,
          temperature: 0.4,
          max_tokens: 1024,
          messages: [
            { role: "system", content: system },
            { role: "user", content: user },
          ],
        }),
      });
      if (!res.ok) throw new Error(`${p.id} ${res.status}`);
      const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
      const text = data.choices?.[0]?.message?.content?.trim();
      if (!text) throw new Error(`${p.id} empty`);
      return text;
    }

    // cloudflare
    const account = process.env.CLOUDFLARE_ACCOUNT_ID!;
    const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/ai/run/${p.model}`, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`,
      },
      body: JSON.stringify({
        max_tokens: 1024,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      }),
    });
    if (!res.ok) throw new Error(`cloudflare ${res.status}`);
    const data = (await res.json()) as { result?: { response?: string } };
    const text = data.result?.response?.trim();
    if (!text) throw new Error("cloudflare empty");
    return text;
  } finally {
    clearTimeout(timer);
  }
}

function log(moduleId: string, provider: string, ok: boolean): void {
  const d = db();
  d.aiLog.push({ id: `ai-${randomBytes(5).toString("hex")}`, at: new Date().toISOString(), module: moduleId, provider, ok });
  if (d.aiLog.length > 200) d.aiLog.splice(0, d.aiLog.length - 200);
  save();
}

/** Simple in-memory limiter: enough to stop casual hammering of a free tier. */
const hits = new Map<string, number[]>();
const LIMIT = 20;
const WINDOW_MS = 60_000;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 500) hits.clear();
  return list.length > LIMIT;
}

export async function askAi(
  moduleId: string,
  input: string,
  preferred?: AiProviderId,
  ip = "local"
): Promise<AiAnswer> {
  const mod = aiModuleById(moduleId);
  const question = input.trim().slice(0, 1200);
  if (!mod || question.length < 3) {
    return { ok: false, reason: "bad-request" };
  }
  if (rateLimited(ip)) {
    return { ok: false, reason: "provider-error" };
  }

  const statuses = aiProviderStatus();
  const order = preferred ? [preferred, ...statuses.map((s) => s.id).filter((id) => id !== preferred)] : statuses.map((s) => s.id);
  const defs = order
    .map((id) => PROVIDERS.find((p) => p.id === id))
    .filter((p): p is ProviderDef => Boolean(p) && aiProviderStatus().find((s) => s.id === p!.id)!.configured);

  if (defs.length === 0) {
    log(moduleId, "none", false);
    return { ok: false, reason: "no-keys" };
  }

  for (const p of defs) {
    try {
      const answer = await callProvider(p, SYSTEM_PROMPT, mod.prompt(question));
      log(moduleId, p.id, true);
      return { ok: true, answer, provider: p.id, model: p.model };
    } catch {
      // try the next configured provider
    }
  }
  log(moduleId, preferred ?? "auto", false);
  return { ok: false, reason: "provider-error" };
}
