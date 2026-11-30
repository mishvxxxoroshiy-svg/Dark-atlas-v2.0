import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { Lock, MessageSquare, Pin, SmilePlus } from "lucide-react";
import { currentUser } from "@/lib/auth";
import { CATEGORIES, getCategory } from "@/lib/categories";
import { dict, normalizeLocale } from "@/lib/i18n";
import { db } from "@/lib/store";
import { pick } from "@/lib/types";
import type { CategoryId } from "@/lib/types";
import NewThreadForm from "./new-thread-form";

export async function generateMetadata(): Promise<Metadata> {
  const store = await cookies();
  const locale = normalizeLocale(store.get("da-locale")?.value);
  return { title: `${dict(locale).nav.community} · Dark Atlas` };
}

export default async function ForumPage() {
  const store = await cookies();
  const locale = normalizeLocale(store.get("da-locale")?.value);
  const t = dict(locale).ui;
  const user = await currentUser();

  const threads = [...db().threads].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    const la = a.replies[a.replies.length - 1]?.createdAt ?? a.createdAt;
    const lb = b.replies[b.replies.length - 1]?.createdAt ?? b.createdAt;
    return lb < la ? -1 : lb > la ? 1 : 0;
  });

  const categoryOptions = CATEGORIES.map((c) => ({ id: c.id, name: pick(c.name, locale) }));

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <header className="corner-frame border border-border/70 bg-card/30 p-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
          Dark Atlas · {dict(locale).nav.community}
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-wide">{t.discussions}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{t.forumLead}</p>
      </header>

      <div className="mt-8">
        <NewThreadForm categories={categoryOptions} signedIn={Boolean(user)} />
      </div>

      <section className="mt-8">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          {t.discussions} · {threads.length}
        </h2>

        {threads.length === 0 ? (
          <p className="mt-4 border border-dashed border-border/70 bg-card/20 p-6 text-sm text-muted-foreground">
            {t.threadEmpty}
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-border/60 border border-border/60">
            {threads.map((thread) => {
              const cat = getCategory(thread.categoryId as CategoryId);
              const up = thread.replies.reduce((acc, r) => acc + r.reactions.up, 0);
              return (
                <li
                  key={thread.id}
                  className={`bg-card/20 p-4 transition-colors hover:bg-card/40 ${thread.pinned ? "border-l-2 border-l-primary" : ""}`}
                >
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em]">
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
                  <Link
                    href={`/forum/${thread.id}`}
                    className="mt-1.5 block font-display text-base font-medium tracking-wide transition-colors hover:text-primary"
                  >
                    {thread.title}
                  </Link>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    <span>{thread.authorName}</span>
                    <span>{thread.createdAt.slice(0, 10)}</span>
                    <span className="flex items-center gap-1">
                      <MessageSquare className="h-3 w-3" aria-hidden /> {t.replies}: {thread.replies.length}
                    </span>
                    <span className="flex items-center gap-1">
                      <SmilePlus className="h-3 w-3" aria-hidden /> {t.reactions}: {up}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
