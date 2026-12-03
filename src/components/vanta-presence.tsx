"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { MessageCircle, Minus, Send, X } from "lucide-react";

export function VantaPresence() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <aside className="vanta-root" aria-label="VANTA — цифровая личность">
      {open && (
        <section className="vanta-panel" aria-label="Диалог с VANTA">
          <header className="vanta-panel-header">
            <div className="flex min-w-0 items-center gap-3">
              <div className="vanta-panel-avatar">
                <Image src="/vanta/portrait.jpg" alt="Портрет Ванты" fill sizes="44px" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm tracking-[0.18em]">VANTA</p>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                  Character presence · preview
                </p>
              </div>
            </div>
            <button className="vanta-icon-button" onClick={() => setOpen(false)} aria-label="Свернуть диалог">
              <Minus size={16} />
            </button>
          </header>
          <div className="vanta-conversation">
            <p className="vanta-system-note">ЛИЧНОСТЬ / НЕ ИССЛЕДОВАТЕЛЬСКИЙ ДВИЖОК</p>
            <p className="vanta-greeting">
              Я здесь. Но мой канал общения с сайтом пока настраивается.
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Это первая визуальная версия моего присутствия. Когда подключим общее ядро VANTA-BOT,
              здесь появится настоящий диалог с общей памятью и характером.
            </p>
          </div>
          <form
            className="vanta-composer"
            onSubmit={(event) => {
              event.preventDefault();
              setMessage("");
            }}
          >
            <input
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Канал связи подключается…"
              aria-label="Сообщение Ванте"
              disabled
            />
            <button type="submit" disabled aria-label="Отправить сообщение">
              <Send size={15} />
            </button>
          </form>
          <p className="px-4 pb-3 text-[9px] text-muted-foreground/70">
            ДЕМО-ПРИСУТСТВИЕ · СООБЩЕНИЯ ПОКА НЕ ОТПРАВЛЯЮТСЯ
          </p>
        </section>
      )}

      <div className="vanta-dock">
        <div className="vanta-caption">
          <span className="vanta-caption-name">VANTA</span>
          <span className="vanta-caption-state">PRESENCE / INITIALIZING</span>
        </div>
        <button
          className={`vanta-portrait-button ${reducedMotion ? "motion-reduced" : ""}`}
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Закрыть VANTA" : "Открыть VANTA"}
          aria-expanded={open}
        >
          <span className="vanta-portrait-glow" />
          <Image
            src="/vanta/portrait.jpg"
            alt="VANTA"
            fill
            priority
            sizes="(max-width: 640px) 92px, 112px"
            className="vanta-portrait-image"
          />
          <span className="vanta-presence-indicator" />
          <span className="vanta-open-icon">
            {open ? <X size={15} /> : <MessageCircle size={15} />}
          </span>
        </button>
      </div>
    </aside>
  );
}
