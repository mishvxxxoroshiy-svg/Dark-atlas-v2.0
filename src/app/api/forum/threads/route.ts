import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { CATEGORIES } from "@/lib/categories";
import { db, save } from "@/lib/store";

export async function POST(request: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  const text = typeof body?.body === "string" ? body.body.trim() : "";
  const categoryId = typeof body?.categoryId === "string" ? body.categoryId : "";

  if (title.length < 4 || title.length > 150) {
    return NextResponse.json({ error: "bad-title" }, { status: 400 });
  }
  if (text.length < 4 || text.length > 8000) {
    return NextResponse.json({ error: "bad-body" }, { status: 400 });
  }
  if (!CATEGORIES.some((c) => c.id === categoryId)) {
    return NextResponse.json({ error: "bad-category" }, { status: 400 });
  }

  const thread = {
    id: `t-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    categoryId,
    title,
    body: text,
    authorId: user.id,
    authorName: user.username,
    createdAt: new Date().toISOString(),
    pinned: false,
    locked: false,
    replies: [],
    reports: [],
  };
  db().threads.push(thread);
  save();
  return NextResponse.json({ id: thread.id }, { status: 201 });
}
