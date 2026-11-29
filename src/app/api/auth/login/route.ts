import { NextResponse } from "next/server";
import { setSessionCookie, verifyLogin } from "@/lib/auth";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const username = typeof body?.username === "string" ? body.username : "";
  const password = typeof body?.password === "string" ? body.password : "";

  const user = await verifyLogin(username, password);
  if (!user) {
    return NextResponse.json({ error: "invalid-credentials" }, { status: 401 });
  }
  await setSessionCookie(user.id);
  return NextResponse.json({ user });
}
