import { NextResponse } from "next/server";
import { aiProviderStatus } from "@/lib/ai";

export async function GET() {
  // Only provider readiness flags are public; key values never leave the server.
  const providers = aiProviderStatus().map((p) => ({
    id: p.id,
    label: p.label,
    model: p.model,
    configured: p.configured,
  }));
  return NextResponse.json({ providers, any: providers.some((p) => p.configured) });
}
