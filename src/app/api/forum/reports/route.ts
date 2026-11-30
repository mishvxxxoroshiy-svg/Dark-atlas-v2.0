import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { db, save } from "@/lib/store";

export async function POST(request: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "auth-required" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const threadId = typeof body?.threadId === "string" ? body.threadId : "";
  const replyId = typeof body?.replyId === "string" ? body.replyId : "";
  const reason = typeof body?.reason === "string" ? body.reason.trim() : "";

  if (reason.length < 3 || reason.length > 500) {
    return NextResponse.json({ error: "bad-reason" }, { status: 400 });
  }

  const thread = db().threads.find((t) => t.id === threadId);
  if (!thread) return NextResponse.json({ error: "not-found" }, { status: 404 });

  const target = replyId ? thread.replies.find((r) => r.id === replyId) : thread;
  if (!target) return NextResponse.json({ error: "not-found" }, { status: 404 });

  if (target.reports.some((r) => r.by === user.id)) {
    return NextResponse.json({ error: "already-reported" }, { status: 409 });
  }

  target.reports.push({ by: user.id, reason, at: new Date().toISOString() });
  save();
  return NextResponse.json({ ok: true }, { status: 201 });
}
