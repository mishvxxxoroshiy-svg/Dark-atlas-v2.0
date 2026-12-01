import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { isAtLeast } from "@/lib/auth-types";
import { db, findUserById, roleOf, save } from "@/lib/store";

export async function POST(request: Request) {
  const admin = await currentUser();
  if (!admin || !isAtLeast(admin.role, "admin")) {
    return NextResponse.json({ error: "auth-required" }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const userId = typeof body?.userId === "string" ? body.userId : "";
  const action = typeof body?.action === "string" ? body.action : "";
  const role = roleOf(typeof body?.role === "string" ? body.role : "");

  const target = findUserById(userId);
  if (!target) return NextResponse.json({ error: "not-found" }, { status: 404 });
  if (target.id === admin.id) {
    return NextResponse.json({ error: "self-change" }, { status: 400 });
  }

  const adminCount = db().users.filter((u) => u.role === "admin" && !u.banned).length;

  switch (action) {
    case "set-role": {
      if (target.role === "admin" && role !== "admin" && adminCount <= 1) {
        return NextResponse.json({ error: "last-admin" }, { status: 400 });
      }
      target.role = role;
      break;
    }
    case "ban": {
      if (target.role === "admin") {
        return NextResponse.json({ error: "forbidden" }, { status: 400 });
      }
      target.banned = true;
      break;
    }
    case "unban":
      target.banned = false;
      break;
    default:
      return NextResponse.json({ error: "bad-action" }, { status: 400 });
  }
  save();
  return NextResponse.json({ ok: true });
}
