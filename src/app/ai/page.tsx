import type { Metadata } from "next";
import { dict, normalizeLocale } from "@/lib/i18n";
import { cookies } from "next/headers";
import { providerStatus } from "@/lib/ai";
import { AiConsole } from "@/components/ai/ai-console";

export const metadata: Metadata = {
  title: "AI",
};

export default function AiPage() {
  return null;
}
