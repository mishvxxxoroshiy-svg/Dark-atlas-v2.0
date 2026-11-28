"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "@/lib/locale-context";
import { dict } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default function LoginPage() {
  const { locale, t } = useLocale();
  const d = dict(locale);
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const errors: Record<string, Record<Locale, string>> = {
    "username-taken": { ru: "Имя уже занято", en: "Username taken", kk: "Атау алынған" },
    "invalid-credentials": {
      ru: "Неверный логин или пароль",
      en: "Wrong login or password",
      kk: "Логин немесе құпиясөз қате",
    },
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(errors[data?.error]?.[locale] ?? t.error);
        return;
      }
      router.push("/profile");
      router.refresh();
    } finally {
      setBusy(false);
    }
  };

  const inputCls =
    "h-10 w-full border border-input bg-card/60 px-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-ring";

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-12">
      <div className="corner-frame border border-border bg-card/40 p-8">
        <h1 className="font-display text-xl font-semibold tracking-wide">
          {mode === "login" ? t.signIn : t.signUp}
        </h1>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          DARK ATLAS · {d.brandTagline}
        </p>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {t.username}
            </label>
            <input
              className={inputCls}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
              minLength={3}
              maxLength={32}
            />
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {t.password}
            </label>
            <input
              className={inputCls}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              required
              minLength={6}
            />
          </div>

          {error && (
            <p className="border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="h-10 w-full border border-primary/50 bg-primary/15 font-mono text-xs uppercase tracking-[0.2em] text-foreground transition-colors hover:bg-primary/25 disabled:opacity-50"
          >
            {busy ? t.loading : mode === "login" ? t.signIn : t.signUp}
          </button>
        </form>

        <button
          type="button"
          onClick={() => {
            setMode(mode === "login" ? "register" : "login");
            setError(null);
          }}
          className="mt-4 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          {mode === "login" ? t.signUp : t.signIn}
        </button>
      </div>
    </div>
  );
}
