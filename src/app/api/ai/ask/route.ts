import { NextResponse } from "next/server";
import { askAi } from "@/lib/ai-engine";
import { db, save } from "@/lib/store";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const question = typeof body?.question === "string" ? body.question : "";
  const locale = typeof body?.locale === "string" ? body.locale : "ru";

  const result = await askAi(question, locale);

  const entry = db().aiLog.at(-1);
  const logEntry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    at: new Date().toISOString(),
    module: "ask",
    provider: result.ok ? result.provider : result.reason,
    ok: result.ok,
  };
  db().aiLog.push(logEntry);
  if (db().aiLog.length > 200) db().aiLog.splice(0, db().aiLog.length - 200);
  save();
  void entry;

  if (result.ok) {
    return NextResponse.json({ ok: true, provider: result.provider, answer: result.answer });
  }
  return NextResponse.json({ ok: false, reason: result.reason }, { status: result.reason === "bad-question" ? 400 : 503 });
}
