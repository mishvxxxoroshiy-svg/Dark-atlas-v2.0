"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useLocale } from "@/lib/locale-context";

export type PubStatus = "draft" | "review" | "published" | "rejected" | "archived";

export interface ContentItem {
  key: string;
  title: string;
  status: PubStatus;
}

const STATUSES: PubStatus[] = ["published", "review", "draft", "rejected", "archived"];

const STATUS_STYLE: Record<PubStatus, string> = {
  published: "text-emerald-500",
  review: "text-amber-500",
  draft: "text-muted-foreground",
  rejected: "text-destructive",
  archived: "text-muted-foreground/70",
};

export function ContentAdmin({ heading, items }: { heading: string; items: ContentItem[] }) {
  const { t } = useLocale();
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const setStatus = async (key: string, status: PubStatus) => {
    setBusyKey(key);
    setError(null);
    try {
      const res = await fetch("/api/admin/content-status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, status }),
      });
      if (!res.ok) {
        setError(t.error);
        return;
      }
      window.location.reload();
    } finally {
      setBusyKey(null);
    }
  };

  const statusLabel = (s: PubStatus) =>
    s === "draft"
      ? t.statusDraft
      : s === "review"
        ? t.statusReview
        : s === "published"
          ? t.statusPublished
          : s === "rejected"
            ? t.statusRejected
            : t.statusArchived;

  return (
    <div className="corner-frame border border-border/70 bg-card/20 p-4">
      <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        {heading}
      </h3>
      {error && (
        <p className="mt-3 border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
          {error}
        </p>
      )}
      <ul className="mt-2 divide-y divide-border/60">
        {items.map((item) => (
          <li
            key={item.key}
            className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-2.5"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-foreground">{item.title}</p>
              <p
                className={`mt-0.5 font-mono text-[9px] uppercase tracking-[0.18em] ${STATUS_STYLE[item.status]}`}
              >
                {statusLabel(item.status)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {busyKey === item.key && (
                <Loader2
                  className="h-3.5 w-3.5 animate-spin text-muted-foreground"
                  aria-hidden
                />
              )}
              <select
                aria-label={`${t.status}: ${item.title}`}
                className="h-8 border border-input bg-card/60 px-2 font-mono text-[10px] uppercase tracking-[0.14em] text-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:opacity-50"
                value={item.status}
                disabled={busyKey === item.key}
                onChange={(e) => setStatus(item.key, e.target.value as PubStatus)}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {statusLabel(s)}
                  </option>
                ))}
              </select>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
