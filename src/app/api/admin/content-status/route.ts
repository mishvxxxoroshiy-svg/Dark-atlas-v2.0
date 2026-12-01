import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { isAtLeast } from "@/lib/auth-types";
import { db, save } from "@/lib/store";
import { ARTICLES } from "@/lib/articles";
import { INVESTIGATIONS } from "@/lib/investigations";
import type { PublicationStatus } from "@/lib/publishing";

const STATUSES: PublicationStatus[] = ["draft", "review", "published", "rejected", "archived"];

export async function POST(request: Request) {
  const admin = await currentUser();
  if (!admin || !isAtLeast(admin.role, "admin")) {
    return NextResponse.json({ error: "auth-required" }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const key = typeof body?.key === "string" ? body.key : "";
  const status = STATUSES.find((s) => s === body?.status);

  const known =
    ARTICLES.some((a) => a.slug === key) || INVESTIGATIONS.some((i) => i.slug === key);
  if (!known || !status) {
    return NextResponse.json({ error: "bad-request" }, { status: 400 });
  }

  if (status === "published") {
    delete db().contentStatus[key];
  } else {
    db().contentStatus[key] = { status };
  }
  save();
  return NextResponse.json({ ok: true });
}
