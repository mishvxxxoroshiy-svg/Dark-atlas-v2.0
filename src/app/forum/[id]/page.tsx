import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import { Lock, Pin } from "lucide-react";
import { currentUser } from "@/lib/auth";
import { isAtLeast } from "@/lib/auth-types";
import { getCategory } from "@/lib/categories";
import { dict, normalizeLocale } from "@/lib/i18n";
import { db } from "@/lib/store";
import { pick } from "@/lib/types";
import type { CategoryId } from "@/lib/types";
import ThreadReplies from "./thread-replies";

interface Params {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const thread = db().threads.find((t) => t.id === id);
  return { title: thread ? `${thread.title} · Dark Atlas` : "Дискуссия" };
}

export default async function ThreadPage({ params }: Params) {
  const { id } = await params;
  const store = await cookies();
  const locale = normalizeLocale(store.get("da-locale")?.value);
  const t = dict(locale).ui;
  const user = await currentUser();

  const thread = db().threads.find((x) => x.id === id);
  if (!thread) notFound();

  const cat = getCategory(thread.categoryId as CategoryId);
  const canModerate = isAtLeast(user?.role, "moderator");

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link
        href="/forum"
        className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
      >
        ← {t.discussions}
      </Link>

      <header className="corner-frame mt-4 border border-border/70 bg-card/30 p-6">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[9px] uppercase tracking-[0.22em]">
          <span style={{ color: cat.color }}>
            {cat.code} · {pick(cat.name, locale)}
          </span>
          {thread.pinned && (
            <span className="flex items-center gap-1 text-primary">
              <Pin className="h-3 w-3" aria-hidden /> {t.pin}
            </span>
          )}
          {thread.locked && (
            <span className="flex items-center gap-1 text-muted-foreground">
              <Lock className="h-3 w-3" aria-hidden /> {t.locked}
            </span>
          )}
        </div>
        <h1 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-wide sm:text-3xl">
          {thread.title}
        </h1>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          {thread.authorName} · {thread.createdAt.slice(0, 10)}
        </p>
        <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">{thread.body}</p>
      </header>

      <ThreadReplies
        threadId={thread.id}
        signedIn={Boolean(user)}
        canModerate={canModerate}
        locked={Boolean(thread.locked)}
        pinned={Boolean(thread.pinned)}
        replies={thread.replies.map((r) => ({
          id: r.id,
          body: r.body,
          authorId: r.authorId,
          authorName: r.authorName,
          createdAt: r.createdAt,
          reactions: r.reactions,
          mine: user ? (r.reactors[user.id] ?? null) : null,
          reported: user ? r.reports.some((rep) => rep.by === user.id) : false,
        }))}
      />
    </article>
  );
}
