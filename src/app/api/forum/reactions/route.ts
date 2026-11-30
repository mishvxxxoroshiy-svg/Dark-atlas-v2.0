import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { db, save } from "@/lib/store";

export async function POST(request: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "auth-required" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const threadId = typeof body?.threadId === "string" ? body.threadId : "";
  const replyId = typeof body?.replyId === "string" ? body.replyId : "";
  const value: "up" | "down" | null =
    body?.value === "up" ? "up" : body?.value === "down" ? "down" : null;

  if (!value) return NextResponse.json({ error: "bad-value" }, { status: 400 });

  const thread = db().threads.find((t) => t.id === threadId);
  const reply = thread?.replies.find((r) => r.id === replyId);
  if (!reply) return NextResponse.json({ error: "not-found" }, { status: 404 });

  const prev = reply.reactors[user.id];
  if (prev === value) {
    delete reply.reactors[user.id];
    reply.reactions[value] -= 1;
  } else {
    if (prev) reply.reactions[prev] -= 1;
    reply.reactors[user.id] = value;
    reply.reactions[value] += 1;
  }
  save();
  return NextResponse.json({ up: reply.reactions.up, down: reply.reactions.down, mine: reply.reactors[user.id] ?? null });
}
