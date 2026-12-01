import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { ShieldAlert, ShieldCheck } from "lucide-react";
import { currentUser, isAdmin } from "@/lib/auth";
import { dict, normalizeLocale } from "@/lib/i18n";
import { db, publicUser } from "@/lib/store";
import { publicationStatus } from "@/lib/publishing";
import { ARTICLES } from "@/lib/articles";
import { INVESTIGATIONS } from "@/lib/investigations";
import { pick } from "@/lib/types";
import type { PublicationStatus } from "@/lib/publishing";
import { UsersAdmin } from "./users-admin";
import { ContentAdmin } from "./content-admin";
import { ForumAdmin } from "./forum-admin";

export async function generateMetadata(): Promise<Metadata> {
  const store = await cookies();
  const locale = normalizeLocale(store.get("da-locale")?.value);
  return { title: `${dict(locale).ui.adminPanel} · Dark Atlas` };
}

export default async function AdminPage() {
  const store = await cookies();
  const locale = normalizeLocale(store.get("da-locale")?.value);
  const t = dict(locale).ui;
  const user = await currentUser();

  if (!isAdmin(user)) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 sm:px-6">
        <div className="corner-frame flex flex-col items-center gap-4 border border-destructive/40 bg-destructive/5 p-10 text-center">
          <ShieldAlert className="h-10 w-10 text-destructive" strokeWidth={1.5} aria-hidden />
          <h1 className="font-display text-2xl font-semibold tracking-wide">{t.adminPanel}</h1>
          <p className="text-sm text-muted-foreground">{t.adminOnly}</p>
          <Link
            href="/"
            className="border border-border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
          >
            Dark Atlas
          </Link>
        </div>
      </div>
    );
  }

  const data = db();
  const users = data.users.map((u) => ({ ...publicUser(u), banned: Boolean(u.banned) }));
  const bannedCount = data.users.filter((u) => u.banned).length;
  const repliesCount = data.threads.reduce((acc, th) => acc + th.replies.length, 0);
  const reportsCount = data.threads.reduce(
    (acc, th) => acc + th.reports.length + th.replies.reduce((a, r) => a + r.reports.length, 0),
    0
  );
  const aiOk = data.aiLog.filter((e) => e.ok).length;

  const articles = ARTICLES.map((a) => ({
    key: a.slug,
    title: pick(a.title, locale),
    status: publicationStatus(a.slug),
  }));
  const investigations = INVESTIGATIONS.map((i) => ({
    key: i.slug,
    title: pick(i.title, locale),
    status: publicationStatus(i.slug),
  }));
  const publishedArticles = articles.filter((a) => a.status === "published").length;
  const publishedCases = investigations.filter((i) => i.status === "published").length;

  const threads = data.threads
    .map((th) => ({
      id: th.id,
      title: th.title,
      authorName: th.authorName,
      createdAt: th.createdAt,
      replies: th.replies.length,
      reports: th.reports.length + th.replies.reduce((a, r) => a + r.reports.length, 0),
      pinned: Boolean(th.pinned),
      locked: Boolean(th.locked),
    }))
    .sort((a, b) => (b.reports ?? 0) - (a.reports ?? 0));

  const aiLog = [...data.aiLog].reverse().slice(0, 15);

  const stats = [
    { label: t.users, value: users.length },
    { label: t.banned, value: bannedCount },
    { label: t.articlesAdmin, value: `${publishedArticles}/${articles.length}` },
    { label: t.investigationsAdmin, value: `${publishedCases}/${investigations.length}` },
    { label: t.discussions, value: data.threads.length },
    { label: t.replies, value: repliesCount },
    { label: t.report, value: reportsCount },
    { label: t.aiLog, value: `${aiOk}/${data.aiLog.length}` },
  ];

  const anchors = [
    { href: "#users", label: t.users },
    { href: "#content", label: `${t.articlesAdmin} · ${t.investigationsAdmin}` },
    { href: "#forum", label: t.forumAdmin },
    { href: "#ai", label: t.aiLog },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="corner-frame border border-border/70 bg-card/30 p-6">
        <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
          <ShieldCheck className="h-4 w-4" strokeWidth={1.5} aria-hidden />
          Dark Atlas · {t.adminPanel}
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-wide">{t.adminPanel}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {t.adminLead}
        </p>
      </header>

      <nav className="mt-6 flex flex-wrap gap-2" aria-label={t.sections}>
        {anchors.map((a) => (
          <a
            key={a.href}
            href={a.href}
            className="border border-border/60 bg-card/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
          >
            {a.label}
          </a>
        ))}
      </nav>

      <section aria-label={t.overview} className="mt-6 grid grid-cols-2 gap-px border border-border/60 bg-border/60 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-card/40 p-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
              {s.label}
            </p>
            <p className="mt-1 font-display text-xl font-semibold text-foreground">{s.value}</p>
          </div>
        ))}
      </section>

      <section id="users" className="mt-10 scroll-mt-20">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          {t.users} · {users.length}
        </h2>
        <div className="mt-4">
          <UsersAdmin users={users} selfId={user!.id} />
        </div>
      </section>

      <section id="content" className="mt-10 scroll-mt-20">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          {t.articlesAdmin} · {t.investigationsAdmin}
        </h2>
        <div className="mt-4 grid gap-6 lg:grid-cols-2">
          <ContentAdmin heading={t.articlesAdmin} items={articles} />
          <ContentAdmin heading={t.investigationsAdmin} items={investigations} />
        </div>
      </section>

      <section id="forum" className="mt-10 scroll-mt-20">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          {t.forumAdmin} · {t.report}: {reportsCount}
        </h2>
        <div className="mt-4">
          <ForumAdmin threads={threads} />
        </div>
      </section>

      <section id="ai" className="mt-10 scroll-mt-20">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          {t.aiLog} · {data.aiLog.length}
        </h2>
        {aiLog.length === 0 ? (
          <p className="mt-4 border border-dashed border-border/70 bg-card/20 p-6 text-sm text-muted-foreground">
            {t.noAiLog}
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-border/60 border border-border/60">
            {aiLog.map((e) => (
              <li key={e.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 bg-card/20 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em]">
                <span className="text-muted-foreground">{e.at.slice(0, 19).replace("T", " ")}</span>
                <span className="text-foreground">{e.module}</span>
                <span className="text-muted-foreground">{e.provider}</span>
                <span className={e.ok ? "text-emerald-500" : "text-destructive"}>
                  {e.ok ? "ok" : "fail"}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
