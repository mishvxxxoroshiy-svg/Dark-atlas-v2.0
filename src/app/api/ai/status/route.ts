import { NextResponse } from "next/server";
import { providerStatus } from "@/lib/ai-engine";

export async function GET() {
  const providers = providerStatus();
  return NextResponse.json({
    ok: providers.some((p) => p.configured),
    providers,
  });
}
