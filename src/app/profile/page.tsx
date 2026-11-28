import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { dict, normalizeLocale } from "@/lib/i18n";
import { cookies } from "next/headers";

export default async function ProfilePage() {
  const user = await currentUser();
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("da-locale")?.value);
  const t = dict(locale).ui;

  if (!user) redirect("/login");

  const roleLabels: Record<string, string> = {
    member: { ru: "Участник", en: "Member", kk: "Қатысушы" }[locale] ?? "Member",
    researcher: { ru: "Исследователь", en: "Researcher", kk: "Зерттеуші" }[locale] ?? "Researcher",
    moderator: { ru: "Модератор", en: "Moderator", kk: "Модератор" }[locale] ?? "Moderator",
    editor: { ru: "Редактор", en: "Editor", kk: "Редактор" }[locale] ?? "Editor",
    admin: { ru: "Администратор", en: "Administrator", kk: "Әкімші" }[locale] ?? "Administrator",
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-2xl font-semibold tracking-wide">{t.profile}</h1>
      <div className="corner-frame mt-6 border border-border bg-card/40 p-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center border border-primary/40 bg-primary/10 font-display text-xl text-primary">
            {user.username.slice(0, 1).toUpperCase()}
          </div>
          <div>
            <div className="font-display text-lg font-medium">{user.username}</div>
            <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {t.role}: <span className="text-primary/90">{roleLabels[user.role]}</span>
            </div>
          </div>
        </div>
        <dl className="mt-6 grid gap-3 border-t border-border/60 pt-4 text-xs">
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">ID</dt>
            <dd className="font-mono text-muted-foreground/80">{user.id}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">{t.memberSince}</dt>
            <dd className="font-mono text-muted-foreground/80">
              {new Date(user.createdAt).toLocaleDateString(locale)}
            </dd>
          </div>
        </dl>
        {user.role === "admin" && (
          <a
            href="/admin"
            className="mt-6 inline-flex h-9 items-center border border-primary/40 bg-primary/10 px-4 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors hover:bg-primary/20"
          >
            {t.adminPanel}
          </a>
        )}
      </div>
    </div>
  );
}
