"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertTriangle, Lock, Pin, ThumbsDown, ThumbsUp, Trash2 } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import { dict } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export interface ReplyView {
  id: string;
  body: string;
  authorId: string;
  authorName: string;
  createdAt: string;
  reactions: { up: number; down: number };
  mine: "up" | "down" | null;
  reported: boolean;
}

interface Props {
  threadId: string;
  replies: ReplyView[];
  signedIn: boolean;
  canModerate: boolean;
  locked: boolean;
  pinned: boolean;
  currentUserId: string | null;
}

export default function ThreadReplies({
  threadId,
  replies,
  signedIn,
  canModerate,
  locked,
  pinned,
  currentUserId,
}: Props) {
  const { locale, t } = useLocale();
  const d = dict(locale);
  const router = useRouter();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [reportFor, setReportFor] = useState<string | null>(null);
  const [reason, setReason] = useState("");

  const post = async (url: string, payload: Record<string, unknown>) => {
    setBusy(true);
    setNotice(null);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        if (data?.error === "auth-required") setNotice(t.authRequired);
        else if (data?.error === "locked") setNotice(t.threadLocked);
        else if (data?.error === "already-reported") setNotice(t.reportSent);
        else setNotice(t.error);
        return false;
      }
      router.refresh();
      return true;
    } finally {
      setBusy(false);
    }
  };

  const submitReply = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await post("/api/forum/replies", { threadId, body: text });
    if (ok) setText("");
  };

  const react = (replyId: string, value: "up" | "down") =>
    post("/api/forum/reactions", { threadId, replyId, value });

  const sendReport = async (replyId: string | null) => {
    const ok = await post("/api/forum/reports", { threadId, replyId, reason });
    if (ok) {
      setReportFor(null);
      setReason("");
      setNotice(t.reportSent);
    }
  };

  const moderate = (action: string, replyId?: string) =>
    post("/api/forum/moderate", { action, threadId, replyId });

  const btnCls =
    "flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40";

  return (
    <section className="mt-8">
      <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        {t.replies} · {replies.length}
      </h2>

      <ul className="mt-4 space-y-4">
        {replies.map((r) => (
          <li key={r.id} className="border border-border/60 bg-card/20 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                {r.authorName} · {r.createdAt.slice(0, 10)}
              </span>
              <div className="flex items-center gap-3">
                {signedIn && !locked && (
                  <>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => react(r.id, "up")}
                      className={`${btnCls} ${r.mine === "up" ? "text-emerald-400" : ""}`}
                      aria-label={t.reactions}
                    >
                      <ThumbsUp className="h-3.5 w-3.5" aria-hidden /> {r.reactions.up}
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => react(r.id, "down")}
                      className={`${btnCls} ${r.mine === "down" ? "text-destructive" : ""}`}
                      aria-label={t.reactions}
                    >
                      <ThumbsDown className="h-3.5 w-3.5" aria-hidden /> {r.reactions.down}
                    </button>
                  </>
                )}
                {signedIn && !r.reported && (
                  <button
                    type="button"
                    onClick={() => setReportFor(reportFor === r.id ? null : r.id)}
                    className={`${btnCls} hover:text-amber-400`}
                  >
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden /> {t.report}
                  </button>
                )}
                {canModerate && (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => moderate("delete-reply", r.id)}
                    className={`${btnCls} hover:text-destructive`}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden /> {t.delete}
                  </button>
                )}
              </div>
            </div>

            {reportFor === r.id && (
              <div className="mt-3 space-y-2 border border-amber-500/30 bg-amber-500/5 p-3">
                <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  {t.reportReason}
                </label>
                <textarea
                  className="w-full border border-input bg-card/60 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  maxLength={500}
                  minLength={3}
                  rows={2}
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={busy || reason.trim().length < 3}
                    onClick={() => sendReport(r.id)}
                    className="border border-primary/50 bg-primary/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors hover:bg-primary/25 disabled:opacity-40"
                  >
                    {t.submit}
                  </button>
                  <button
                    type="button"
                    onClick={() => setReportFor(null)}
                    className="border border-border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {t.cancel}
                  </button>
                </div>
              </div>
            )}

            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">{r.body}</p>
          </li>
        ))}
      </ul>

      {replies.length === 0 && (
        <p className="mt-4 border border-dashed border-border/70 bg-card/20 p-5 text-sm text-muted-foreground">
          {t.noResults}
        </p>
      )}

      {notice && (
        <p className="mt-4 border border-border/60 bg-card/30 px-3 py-2 text-xs text-muted-foreground">{notice}</p>
      )}

      {canModerate && (
        <div className="mt-5 flex flex-wrap gap-2 border border-border/60 bg-card/20 p-3">
          <button type="button" disabled={busy} onClick={() => moderate(pinned ? "unpin" : "pin")} className={btnCls}>
            <Pin className="h-3.5 w-3.5" aria-hidden /> {pinned ? t.unpin : t.pin}
          </button>
          <button type="button" disabled={busy} onClick={() => moderate(locked ? "unlock" : "lock")} className={btnCls}>
            <Lock className="h-3.5 w-3.5" aria-hidden /> {locked ? t.unlock : t.locked}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              if (window.confirm(t.confirmDelete)) moderate("delete-thread");
            }}
            className={`${btnCls} hover:text-destructive`}
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden /> {t.delete}
          </button>
        </div>
      )}

      {locked ? (
        <p className="mt-6 border border-border/60 bg-card/20 p-4 text-sm text-muted-foreground">{t.threadLocked}</p>
      ) : signedIn ? (
        <form onSubmit={submitReply} className="corner-frame mt-6 space-y-3 border border-border/70 bg-card/30 p-5">
          <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            {t.writeReply}
          </label>
          <textarea
            className="min-h-28 w-full resize-y border border-input bg-card/60 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
            minLength={2}
            maxLength={4000}
          />
          <button
            type="submit"
            disabled={busy}
            className="border border-primary/50 bg-primary/15 px-5 py-2 font-mono text-xs uppercase tracking-[0.2em] transition-colors hover:bg-primary/25 disabled:opacity-50"
          >
            {t.reply}
          </button>
        </form>
      ) : (
        <p className="mt-6 border border-dashed border-border/70 bg-card/20 p-4 text-sm text-muted-foreground">
          {t.authRequired}{" "}
          <Link href="/login" className="text-primary underline underline-offset-2 hover:text-foreground">
            {d.ui.signIn}
          </Link>
        </p>
      )}
    </section>
  );
}
