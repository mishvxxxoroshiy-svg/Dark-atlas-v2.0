import type { Metadata } from "next";
import { dict, normalizeLocale } from "@/lib/i18n";
import { pick } from "@/lib/types";
import { cookies } from "next/headers";
import { GRAPH_ENTITIES, GRAPH_LINKS } from "@/lib/graph";
import { GraphView } from "@/components/graph/graph-view";

export const metadata: Metadata = {
  title: "Граф связей",
};

export default function GraphPage() {
  return null;
}
