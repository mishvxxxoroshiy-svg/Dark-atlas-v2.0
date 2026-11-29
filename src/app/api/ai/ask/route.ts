import { NextResponse } from "next/server";
import { askAi, type AiProviderId } from "@/lib/ai";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const moduleId = typeof body?.module === "string" ? body.module : "";
  const input = typeof body?.input === "string" ? body.input : "";
  const preferred =
    typeof body?.provider === "string" && body.provider !== "auto"
      ? (body.provider as AiProviderId)
      : undefined;

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";

  const result = await askAi(moduleId, input, preferred, ip);
  if (!result.ok) {
    return NextResponse.json({ reason: result.reason }, { status: result.reason === "bad-request" ? 400 : 503 });
  }
  return NextResponse.json({ answer: result.answer, provider: result.provider, model: result.model });
}
