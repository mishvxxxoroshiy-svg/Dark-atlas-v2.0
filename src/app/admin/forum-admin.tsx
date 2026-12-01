"use client";

import { useState } from "react";
import { Flag, Loader2, Lock, LockOpen, Pin, PinOff, Trash2 } from "lucide-react";
import { useLocale } from "@/lib/locale-context";

export interface AdminThread {
  id: string;
  title: string;
  authorName: string;
  createdAt: string;
  replies: number;
  reports: number;
  pinned: boolean;
  locked: boolean;
}

export function ForumAdmin({ threads }: { threads: AdminThread[] }) {
  const { t } = useLocale();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const act = async (threadId: string, action: string) => {
    if (action === "delete-thread" && !window.confirm(t.confirmDelete)) return;
    setBusyId(threadId);
    setError(null);
    try {
      const res = await fetch("/api/forum/moderate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ threadId, action }),
      });
      if (!res.ok) {
        setError(t.error);
        return;
      }
      window.location.reload();
    } finally {
      setBusyId(null);
    }
  };

  if (threads.length === 0) {
    return (
      <p className="border border-dashed border-border/70 bg-card/20 p-6 text-sm text-muted-foreground">
        {t.threadEmpty}
      </p>
    );
  }

  const btn =
    "flex h-8 items-center gap-1.5 border px-3 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div>
      {error && (
        <p className="mb-3 border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
          {error}
        </p>
      )}
      <ul className="divide-y divide-border/60 border border-border/60">
        {threads.map((th) => {
          const busy = busyId === th.id;
          return (
            <li
              key={th.id}
              className={`bg-card/20 px-4 py-3 ${th.pinned ? "border-l-2 border-l-primary" : ""}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                <div className="min-w-0 flex-1">
                  <p className="font-display text-sm font-medium tracking-wide text-foreground">
                    {th.title}
                  </p>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    <span>{th.authorName}</span>
                    <span>{th.createdAt.slice(0, 10)}</span>
                    <span>
                      {t.replies}: {th.replies}
                    </span>
                    {th.reports > 0 && (
                      <span className="flex items-center gap-1 text-amber-500">
                        <Flag className="h-3 w-3" aria-hidden /> {t.report}: {th.reports}
                      </span>
                    )}
                    {th.locked && (
                      <span className="flex items-center gap-1">
                        <Lock className="h-3 w-3" aria-hidden /> {t.locked}
                      </span>
                    )}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {busy && (
                    <Loader2
                      className="h-3.5 w-3.5 animate-spin text-muted-foreground"
                      aria-hidden
                    />
                  )}
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => act(th.id, th.pinned ? "unpin" : "pin")}
                    className={`${btn} border-border/70 text-muted-foreground hover:text-foreground`}
                  >
                    {th.pinned ? (
                      <>
                        <PinOff className="h-3.5 w-3.5" aria-hidden /> {t.unpin}
                      </>
                    ) : (
                      <>
                        <Pin className="h-3.5 w-3.5" aria-hidden /> {t.pin}
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => act(th.id, th.locked ? "unlock" : "lock")}
                    className={`${btn} border-border/70 text-muted-foreground hover:text-foreground`}
                  >
                    {th.locked ? (
                      <>
                        <LockOpen className="h-3.5 w-3.5" aria-hidden /> {t.unlock}
                      </>
                    ) : (
                      <>
                        <Lock className="h-3.5 w-3.5" aria-hidden /> {t.locked}
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => act(th.id, "delete-thread")}
                    className={`${btn} border-destructive/50 text-destructive hover:bg-destructive/10`}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden /> {t.delete}
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
