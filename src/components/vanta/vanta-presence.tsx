"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageCircle, Minus, X } from "lucide-react";

export function VantaPresence({ linkLabel }: { linkLabel: string }) {
  const [open, setOpen] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <aside className="vanta-presence" aria-label="VANTA">
      {open ? (
        <section className="vanta-panel" aria-label="Панель VANTA">
          <header className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
            <div className="vanta-avatar vanta-avatar-small">
              {!portraitFailed ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src="/vanta/portrait.webp"
                  alt="Портрет VANTA"
                  onError={() => setPortraitFailed(true)}
                />
              ) : (
                <span aria-hidden="true">V</span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-display text-sm tracking-[0.18em] text-white">VANTA</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">
                Личность DARK ATLAS
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-sm p-2 text-white/55 transition hover:bg-white/10 hover:text-white"
              aria-label="Свернуть VANTA"
            >
              <Minus size={16} />
            </button>
          </header>

          <div className="vanta-panel-body">
            <div className="vanta-portrait-stage">
              {!portraitFailed ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src="/vanta/portrait.webp"
                  alt="VANTA — утверждённый образ"
                  onError={() => setPortraitFailed(true)}
                />
              ) : (
                <div className="vanta-portrait-fallback" aria-label="Портрет ожидает загрузки">
                  <span>V</span>
                  <small>IDENTITY ASSET PENDING</small>
                </div>
              )}
              <span className="vanta-scanline" />
            </div>
            <div className="mt-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-primary">
                Визуальное присутствие активировано
              </p>
              <p className="mt-2 text-sm leading-6 text-white/75">
                Я буду находиться здесь, пока ты исследуешь DARK ATLAS.
              </p>
              <p className="mt-2 text-xs leading-5 text-white/40">
                Диалоговый канал ещё не подключён. Я не буду имитировать ответы или
                показывать вымышленный статус онлайн.
              </p>
            </div>
          </div>
          <div className="px-4 pb-4">
            <Link href="/vanta" className="block border border-primary/35 bg-primary/10 px-3 py-2 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-white/80 transition hover:bg-primary/20 hover:text-white">
              {linkLabel} →
            </Link>
          </div>
          <footer className="border-t border-white/10 px-4 py-3">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.12em] text-white/35">
              <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px_hsl(352_58%_45%)]" />
              Interface preview · Core connection pending
            </div>
          </footer>
        </section>
      ) : null}

      <button
        type="button"
        className={`vanta-trigger ${open ? "vanta-trigger-open" : ""}`}
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? "Закрыть VANTA" : "Открыть VANTA"}
      >
        <span className="vanta-avatar">
          {!portraitFailed ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src="/vanta/portrait.webp"
              alt=""
              onError={() => setPortraitFailed(true)}
            />
          ) : (
            <span aria-hidden="true">V</span>
          )}
        </span>
        <span className="vanta-trigger-copy">
          <strong>VANTA</strong>
          <small>ПРИСУТСТВИЕ</small>
        </span>
        <span className="vanta-trigger-icon">
          {open ? <X size={15} /> : <MessageCircle size={15} />}
        </span>
        <span className="vanta-pulse" aria-hidden="true" />
      </button>
    </aside>
  );
}
