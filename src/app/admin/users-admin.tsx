"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, ShieldBan, ShieldCheck } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import type { Role, SessionUser } from "@/lib/auth-types";

const ROLES: Role[] = ["member", "researcher", "editor", "moderator", "admin"];

export function UsersAdmin({ users, selfId }: { users: SessionUser[]; selfId: string }) {
  const { t } = useLocale();
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const act = async (userId: string, payload: Record<string, string>) => {
    setBusyId(userId);
    setError(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, ...payload }),
      });
      if (!res.ok) {
        setError(t.error);
        return;
      }
      router.refresh();
    } finally {
      setBusyId(null);
    }
  };

  if (users.length === 0) {
    return (
      <p className="border border-dashed border-border/70 bg-card/20 p-6 text-sm text-muted-foreground">
        {t.noResults}
      </p>
    );
  }

  const selectCls =
    "h-8 border border-input bg-card/60 px-2 font-mono text-[10px] uppercase tracking-[0.14em] text-foreground focus:outline-none focus:ring-1 focus:ring-ring";

  return (
    <div>
      {error && (
        <p className="mb-3 border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
          {error}
        </p>
      )}
      <ul className="divide-y divide-border/60 border border-border/60">
        {users.map((u) => {
          const self = u.id === selfId;
          const busy = busyId === u.id;
          return (
            <li
              key={u.id}
              className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 bg-card/20 px-4 py-3"
            >
              <div className="min-w-40">
                <p className="font-display text-sm font-medium tracking-wide text-foreground">
                  {u.username}
                  {u.role === "admin" && (
                    <span className="ml-2 font-mono text-[9px] uppercase tracking-[0.18em] text-primary">
                      admin
                    </span>
                  )}
                  {u.role !== "admin" && self && (
                    <span className="ml-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                      you
                    </span>
                  )}
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {t.memberSince} {u.createdAt.slice(0, 10)}
                  {u.role !== "admin" && self ? "" : ""}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <select
                  aria-label={`${t.role}: ${u.username}`}
                  className={selectCls}
                  value={u.role}
                  disabled={self || busy}
                  onChange={(e) => act(u.id, { action: "set-role", role: e.target.value })}
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                {!self && (
                  <button
                    type="button"
                    disabled={busy || u.role === "admin"}
                    onClick={() => act(u.id, { action: u.role === "admin" ? "unban" : "ban" })}
                    className={`flex h-8 items-center gap-1.5 border px-3 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                      false
                        ? "border-emerald-600/50 text-emerald-500 hover:bg-emerald-600/10"
                        : "border-destructive/50 text-destructive hover:bg-destructive/10"
                    }`}
                  >
                    {busy ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
                    ) : false ? (
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
                    ) : (
                      <ShieldBan className="h-3.5 w-3.5" aria-hidden />
                    )}
                    {false ? t.unbanAction : t.banAction}
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
