import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { isAtLeast } from "@/lib/auth-types";
import { db, save } from "@/lib/store";

export async function POST(request: Request) {
  const user = await currentUser();
  if (!isAtLeast(user?.role, "moderator")) {
    return NextResponse.json({ error: "auth-required" }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const action = typeof body?.action === "string" ? body.action : "";
  const threadId = typeof body?.threadId === "string" ? body.threadId : "";
  const replyId = typeof body?.replyId === "string" ? body.replyId : "";

  const thread = db().threads.find((t) => t.id === threadId);
  if (!thread) return NextResponse.json({ error: "not-found" }, { status: 404 });

  switch (action) {
    case "pin":
      thread.pinned = true;
      break;
    case "unpin":
      thread.pinned = false;
      break;
    case "lock":
      thread.locked = true;
      break;
    case "unlock":
      thread.locked = false;
      break;
    case "delete-thread":
      db().threads = db().threads.filter((t) => t.id !== threadId);
      break;
    case "delete-reply": {
      if (replyId) thread.replies = thread.replies.filter((r) => r.id !== replyId);
      break;
    }
    default:
      return NextResponse.json({ error: "bad-action" }, { status: 400 });
  }
  save();
  return NextResponse.json({ ok: true });
}
