import { NextResponse } from "next/server";
import { askAI, isAiModule, isAiProviderId } from "@/lib/ai";
import { normalizeLocale } from "@/lib/i18n";
import { currentUser } from "@/lib/auth";

const MAX_QUESTION = 2000;
const COOLDOWN_MS = 4000;

const lastCallByClient = new Map<string, number>();

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, reason: "bad-request" }, { status: 400 });
  }

  const data = (body ?? {}) as Record<string, unknown>;
  const question = typeof data.question === "string" ? data.question.trim() : "";
  if (!question || question.length > MAX_QUESTION) {
    return NextResponse.json({ ok: false, reason: "bad-question" }, { status: 400 });
  }
  if (!isAiModule(data.module)) {
    return NextResponse.json({ ok: false, reason: "bad-module" }, { status: 400 });
  }
  if (data.provider !== undefined && !isAiProviderId(data.provider)) {
    return NextResponse.json({ ok: false, reason: "bad-provider" }, { status: 400 });
  }

  const user = await currentUser();
  const clientKey = user?.id ?? "anon";
  const now = Date.now();
  const last = lastCallByClient.get(clientKey) ?? 0;
  if (now - last < COOLDOWN_MS) {
    return NextResponse.json({ ok: false, reason: "rate-limited" }, { status: 429 });
  }
  lastCallByClient.set(clientKey, now);
  if (lastCallByClient.size > 1000) {
    for (const [k, t] of lastCallByClient) {
      if (now - t > 60_000) lastCallByClient.delete(k);
    }
  }

  const result = await askAI({
    module: data.module,
    question,
    locale: normalizeLocale(typeof data.locale === "string" ? data.locale : undefined),
    provider: data.provider,
  });

  if (!result.ok) {
    const status = result.reason === "no-keys" ? 503 : 502;
    return NextResponse.json(result, { status });
  }
  return NextResponse.json(result);
}
