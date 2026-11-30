import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { db, save } from "@/lib/store";

export async function POST(request: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "auth-required" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const threadId = typeof body?.threadId === "string" ? body.threadId : "";
  const text = typeof body?.body === "string" ? body.body.trim() : "";

  if (text.length < 2 || text.length > 4000) {
    return NextResponse.json({ error: "bad-body" }, { status: 400 });
  }

  const thread = db().threads.find((t) => t.id === threadId);
  if (!thread) return NextResponse.json({ error: "not-found" }, { status: 404 });
  if (thread.locked) return NextResponse.json({ error: "locked" }, { status: 403 });

  const reply = {
    id: `r-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    threadId,
    body: text,
    authorId: user.id,
    authorName: user.username,
    createdAt: new Date().toISOString(),
    reactions: { up: 0, down: 0 },
    reactors: {},
    reports: [],
  };
  thread.replies.push(reply);
  save();
  return NextResponse.json({ id: reply.id }, { status: 201 });
}
