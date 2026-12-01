"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLocale } from "@/lib/locale-context";
import type { SessionUser } from "@/lib/auth-types";

export function AuthMenu() {
  const { t } = useLocale();
  const [user, setUser] = useState<SessionUser | null | undefined>(undefined);

  useEffect(() => {
    let alive = true;
    fetch("/api/auth/session")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (alive) setUser(data?.user ?? null);
      })
      .catch(() => {
        if (alive) setUser(null);
      });
    return () => {
      alive = false;
    };
  }, []);

  const signOut = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/";
  };

  if (user === undefined) {
    return <div className="h-9 w-20 animate-pulse bg-muted/40" aria-hidden />;
  }

  if (!user) {
    return (
      <Link
        href="/login"
        className="flex h-9 items-center border border-primary/40 bg-primary/10 px-3 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground transition-colors hover:bg-primary/20"
      >
        {t.signIn}
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {user.role === "admin" && (
        <Link
          href="/admin"
          className="flex h-9 items-center border border-primary/40 bg-primary/10 px-3 font-mono text-[10px] uppercase tracking-[0.16em] text-primary transition-colors hover:bg-primary/20"
        >
          {t.adminPanel}
        </Link>
      )}
      <Link
        href="/profile"
        className="flex h-9 items-center border border-border px-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
      >
        {user.username}
        <span className="ml-2 hidden text-primary/80 sm:inline">{user.role}</span>
      </Link>
      <button
        type="button"
        onClick={signOut}
        className="hidden h-9 items-center px-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground sm:flex"
      >
        {t.signOut}
      </button>
    </div>
  );
}
