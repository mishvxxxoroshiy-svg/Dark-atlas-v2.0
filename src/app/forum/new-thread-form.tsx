"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { useLocale } from "@/lib/locale-context";

interface CategoryOption {
  id: string;
  name: string;
}

export default function NewThreadForm({
  categories,
  signedIn,
}: {
  categories: CategoryOption[];
  signedIn: boolean;
}) {
  const { t } = useLocale();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? "unsolved");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (!signedIn) {
    return (
      <div className="corner-frame flex flex-wrap items-center justify-between gap-3 border border-border/60 bg-card/20 p-4">
        <p className="text-sm text-muted-foreground">{t.authRequired}</p>
        <Link
          href="/login"
          className="border border-primary/50 bg-primary/15 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors hover:bg-primary/25"
        >
          {t.signIn}
        </Link>
      </div>
    );
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="corner-frame w-full border border-primary/40 bg-primary/10 px-4 py-3 font-mono text-xs uppercase tracking-[0.2em] transition-colors hover:bg-primary/20"
      >
        + {t.newDiscussion}
      </button>
    );
  }

  const inputCls =
    "w-full border border-input bg-card/60 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-ring";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/forum/threads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, body, categoryId }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setError(t.error);
        return;
      }
      setOpen(false);
      setTitle("");
      setBody("");
      if (data?.id) router.push(`/forum/${data.id}`);
      else router.refresh();
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="corner-frame space-y-4 border border-border/70 bg-card/30 p-5">
      <div>
        <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          {t.threadTitle}
        </label>
        <input
          className={inputCls}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          minLength={4}
          maxLength={150}
        />
      </div>
      <div>
        <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          {t.category}
        </label>
        <select
          className={inputCls}
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
        >
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          {t.threadBody}
        </label>
        <textarea
          className={`${inputCls} min-h-32 resize-y`}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
          minLength={4}
          maxLength={8000}
        />
      </div>

      {error && (
        <p className="border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
          {error}
        </p>
      )}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={busy}
          className="border border-primary/50 bg-primary/15 px-5 py-2 font-mono text-xs uppercase tracking-[0.2em] transition-colors hover:bg-primary/25 disabled:opacity-50"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : t.submit}
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="border border-border px-5 py-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
        >
          {t.cancel}
        </button>
      </div>
    </form>
  );
}
