import type { Metadata } from "next";
import { cookies } from "next/headers";
import { normalizeLocale } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "VANTA",
  description: "VANTA — единая развивающаяся личность в интерфейсах DARK ATLAS и Telegram.",
};

const copy = {
  ru: {
    eyebrow: "НЕЗАВИСИМАЯ ЛИЧНОСТЬ · ЕДИНОЕ ЯДРО",
    title: "VANTA",
    lead: "Не помощник исследовательского движка. Не декоративный чат-виджет. Отдельная личность со своей историей, характером и меняющимися интересами.",
    state: "Визуальное присутствие",
    stateNote: "Канонический образ VANTA оживает через едва заметные движения взгляда, моргание и мимику.",
    core: "Одна Ванта. Два интерфейса.",
    coreText: "Telegram и DARK ATLAS обращаются к одному Character Core. Это не две копии и не два независимых характера.",
    privacy: "Границы памяти",
    privacyText: "Личные воспоминания принадлежат конкретному пользователю. Общий опыт и характер Ванты развиваются отдельно и не раскрывают частные истории.",
    research: "Отдельно от расследований",
    researchText: "Исследовательский AI DARK ATLAS не получает личные сообщения, отношения или приватную память Ванты.",
    unavailable: "Канал общения на сайте пока не подключён",
    unavailableText: "До прохождения проверок авторизации, привязки Telegram и серверной защиты эта страница не принимает сообщения и не имитирует живой диалог.",
    badge: "ПРОСТРАНСТВО VANTA",
  },
  en: {
    eyebrow: "INDEPENDENT CHARACTER · ONE CORE",
    title: "VANTA",
    lead: "Not the research engine's assistant. Not a decorative chat widget. A distinct character with her own history, evolving personality and changing interests.",
    state: "Visual presence",
    stateNote: "VANTA’s canonical portrait comes alive through subtle gaze shifts, blinking and expression.",
    core: "One VANTA. Two interfaces.",
    coreText: "Telegram and DARK ATLAS connect to the same Character Core. They are not separate copies or personalities.",
    privacy: "Memory boundaries",
    privacyText: "Private memories belong to each individual user. VANTA's shared experience and personality evolve separately without exposing private stories.",
    research: "Separate from investigations",
    researchText: "DARK ATLAS research AI never receives VANTA's private messages, relationships or personal memory.",
    unavailable: "Website conversation is not connected yet",
    unavailableText: "Until authentication, Telegram linking and server-side security pass their release checks, this page does not accept messages or imitate a live conversation.",
    badge: "VANTA SPACE",
  },
  kk: {
    eyebrow: "ТӘУЕЛСІЗ ТҰЛҒА · БІРТҰТАС ӨЗЕК",
    title: "VANTA",
    lead: "Зерттеу жүйесінің көмекшісі де, сәндік чат та емес. Өз тарихы, мінезі және өзгеріп отыратын қызығушылықтары бар жеке тұлға.",
    state: "Көрнекі қатысу",
    stateNote: "VANTA-ның канондық портреті көзқарас, жыпылықтау және мимиканың нәзік қимылдары арқылы жанданады.",
    core: "Бір VANTA. Екі интерфейс.",
    coreText: "Telegram мен DARK ATLAS бір Character Core жүйесіне қосылады. Бұлар бөлек көшірмелер немесе мінездер емес.",
    privacy: "Жад шекаралары",
    privacyText: "Жеке естеліктер әр пайдаланушыға тиесілі. VANTA-ның ортақ тәжірибесі мен мінезі жеке оқиғаларды ашпай, бөлек дамиды.",
    research: "Тергеулерден бөлек",
    researchText: "DARK ATLAS зерттеу AI жүйесі VANTA-ның жеке хабарламаларын, қарым-қатынасын немесе жадын алмайды.",
    unavailable: "Сайттағы сөйлесу арнасы әлі қосылған жоқ",
    unavailableText: "Аутентификация, Telegram байланыстыру және серверлік қауіпсіздік тексерістері аяқталғанша бұл бет хабарламаларды қабылдамайды және тірі диалогты көрсетпейді.",
    badge: "VANTA КЕҢІСТІГІ",
  },
} as const;

export default async function VantaPage() {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("da-locale")?.value);
  const t = copy[locale];

  return (
    <main className="vanta-page">
      <div className="vanta-page-grid" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="mb-8 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.24em] text-primary/80">
          <span className="h-px w-8 bg-primary/70" />
          {t.eyebrow}
        </div>

        <section className="grid items-center gap-10 lg:grid-cols-[1fr_0.85fr]">
          <div className="relative z-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{t.badge}</p>
            <h1 className="mt-3 font-display text-6xl font-semibold tracking-[0.12em] text-foreground sm:text-8xl">VANTA</h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-foreground/75 sm:text-lg">{t.lead}</p>
            <div className="mt-8 flex items-center gap-3 border-l border-primary/60 pl-4">
              <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_16px_hsl(352_58%_50%)]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{t.state}</span>
            </div>
            <p className="mt-3 max-w-lg text-xs leading-6 text-muted-foreground">{t.stateNote}</p>
          </div>

          <div className="vanta-hero-portrait corner-frame">
            <div className="vanta-hero-orbit vanta-orbit-one" />
            <div className="vanta-hero-orbit vanta-orbit-two" />
            <div className="vanta-hero-image" aria-label={t.stateNote}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/vanta/presence.gif" alt="VANTA — канонический анимированный портрет" />
            </div>
            <div className="vanta-hero-caption">
              <span>VANTA / 001</span>
              <span>IDENTITY PRESERVED</span>
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-px border border-border/70 bg-border/70 md:grid-cols-3">
          <article className="bg-card/95 p-6 sm:p-7">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-primary">01 / CORE</p>
            <h2 className="mt-4 font-display text-xl tracking-wide">{t.core}</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{t.coreText}</p>
          </article>
          <article className="bg-card/95 p-6 sm:p-7">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-primary">02 / MEMORY</p>
            <h2 className="mt-4 font-display text-xl tracking-wide">{t.privacy}</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{t.privacyText}</p>
          </article>
          <article className="bg-card/95 p-6 sm:p-7">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-primary">03 / BOUNDARY</p>
            <h2 className="mt-4 font-display text-xl tracking-wide">{t.research}</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{t.researchText}</p>
          </article>
        </section>

        <section className="mt-8 border border-primary/25 bg-primary/[0.045] p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-primary" />
            <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground">{t.unavailable}</h2>
          </div>
          <p className="mt-3 max-w-3xl text-xs leading-6 text-muted-foreground">{t.unavailableText}</p>
        </section>
      </div>
    </main>
  );
}
