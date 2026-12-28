"use client";

import { useEffect, useRef, useState, type MouseEventHandler } from "react";
import type { FormType } from "@/content/forms";
import { En } from "./en";
import { chooseRole, isHomeReload } from "./home-content";
import { SlipForm } from "./slip-form";

type Props = {
  titleStart: string;
  titleEnd: string;
  text: string;
  brandCta: string;
  creatorCta: string;
};

// Kapatma animasyonunun süresiyle (globals.css, .page-sheet) uyumlu olmalı.
const CLOSE_MS = 450;

/** Marka sahnesi: süzülen ürün kartları ve beliren sipariş bildirimi (temsili). */
function BrandArt() {
  const tiles = [
    { cls: "-rotate-12 translate-y-3", delay: "0s", path: "M18 22h28l-3 30H21ZM24 22v-6a8 8 0 0 1 16 0v6" },
    { cls: "z-[1] scale-125", delay: "-1.6s", path: "M16 24h32v26a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4ZM13 16h38v8H13Z" },
    { cls: "rotate-12 translate-y-5", delay: "-3.2s", path: "M26 14h12v8l5 8v22a3 3 0 0 1-3 3H24a3 3 0 0 1-3-3V30l5-8ZM21 36h22" },
  ];
  return (
    <div aria-hidden="true" className="relative flex h-full items-center justify-center gap-3">
      {tiles.map((t) => (
        <div key={t.path} className={t.cls}>
          <div className="float grid size-20 place-items-center rounded-2xl border border-line bg-raised shadow-2xl md:size-24" style={{ animationDelay: t.delay }}>
            <svg viewBox="0 0 64 64" className="size-12 md:size-14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
              <path d={t.path} />
            </svg>
          </div>
        </div>
      ))}
      <span className="pop absolute top-1 right-2 z-[2] flex items-center gap-2 rounded-full bg-snow px-3 py-1.5 text-xs font-extrabold text-night shadow-xl">
        <span className="size-2 rounded-full bg-pink" /> Yeni sipariş
      </span>
    </div>
  );
}

/** Creator sahnesi: canlı yayın ekranı; yorumlar akar, kalpler yükselir (temsili). */
function CreatorArt() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-full w-36 md:w-44">
      <div className="absolute inset-0 overflow-hidden rounded-[1.75rem] border border-line bg-gradient-to-b from-raised to-night shadow-2xl">
        <span className="absolute top-3 left-3 rounded-md bg-pink px-1.5 py-0.5 text-[0.6rem] font-extrabold text-night">CANLI</span>
        <span className="absolute top-3 right-3 text-[0.6rem] font-bold text-muted">örnek</span>
        <span className="absolute top-[34%] left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-snow/10 pl-1 text-lg transition-transform duration-300 group-hover:scale-125">▶</span>
        {["Fiyatı ne?", "Sızdırıyor mu?", "Linki attın mı?"].map((c, i) => (
          <span key={c} className="comment absolute bottom-3 left-3 rounded-full bg-snow/15 px-2.5 py-1 text-[0.65rem] font-semibold" style={{ animationDelay: `${i * 3}s` }}>
            {c}
          </span>
        ))}
      </div>
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className={`heart absolute right-2 bottom-6 text-xl ${i % 2 ? "text-cyan" : "text-pink"}`}
          style={{ animationDelay: `${i * 0.75}s`, "--hx": `${i % 2 ? 14 : -18}px` } as React.CSSProperties}
        >
          ♥
        </span>
      ))}
    </div>
  );
}

/** Düetin bir yarısı. "Başvur" formu, panelin geri kalanı o tarafın içeriğini açar. */
function Door({
  role,
  cta,
  hint,
  more,
  inert,
  onApply,
}: {
  role: FormType;
  cta: string;
  hint: string;
  more: string;
  inert: boolean;
  onApply: MouseEventHandler<HTMLButtonElement>;
}) {
  const brand = role === "brand";
  return (
    <div
      inert={inert}
      data-fx
      className={`card group flex min-w-0 flex-col gap-4 overflow-hidden p-5 transition-[flex-grow,border-color] duration-500 md:flex-1 md:p-8 md:hover:flex-[1.5] motion-reduce:transition-none ${brand ? "accent-pink" : "accent-cyan"}`}
    >
      <span aria-hidden="true" className="absolute -bottom-24 left-1/2 -z-10 size-72 -translate-x-1/2 rounded-full bg-accent opacity-25 blur-[90px] transition-opacity duration-500 group-hover:opacity-50" />
      <div className="flex items-center justify-between gap-3">
        <p className="text-[0.7rem] font-extrabold tracking-[0.2em] text-accent uppercase">{hint}</p>
        <button
          type="button"
          aria-label={brand ? "Marka başvuru formunu aç" : "Creator başvuru formunu aç"}
          onClick={onApply}
          className="btn relative z-[2] shrink-0 !px-5 text-sm"
        >
          Başvur <span aria-hidden="true">↗</span>
        </button>
      </div>
      <div className="h-44 shrink-0 md:h-auto md:min-h-44 md:flex-1">{brand ? <BrandArt /> : <CreatorArt />}</div>
      <button
        type="button"
        onClick={() => chooseRole(role)}
        className="flex cursor-pointer flex-col items-start text-left after:absolute after:inset-0 after:z-[1]"
      >
        <span className="font-display text-[clamp(1.9rem,4.2vw,3.5rem)] leading-none font-extrabold tracking-tight transition-[text-shadow] group-hover:[text-shadow:-4px_0_var(--color-cyan),4px_0_var(--color-pink)]">{cta}</span>
        <span className="mt-3 text-sm font-bold text-muted transition-colors group-hover:text-accent">{more}</span>
      </button>
    </div>
  );
}

export function ApplyHero({
  titleStart,
  titleEnd,
  text,
  brandCta,
  creatorCta,
}: Props) {
  const [choice, setChoice] = useState<FormType | null>(null);
  const [closing, setClosing] = useState(false);
  const lastTrigger = useRef<HTMLElement | null>(null);
  // Form açıkken eklenen geçmiş kaydı: telefonun geri tuşu siteden çıkmak yerine formu kapatır.
  const inHistory = useRef(false);

  useEffect(() => {
    if (!closing) return;
    const id = window.setTimeout(() => {
      setChoice(null);
      setClosing(false);
      // Kapılar `inert` kalktıktan sonra odak geri verilir.
      window.requestAnimationFrame(() => lastTrigger.current?.focus({ preventScroll: true }));
    }, CLOSE_MS);
    return () => window.clearTimeout(id);
  }, [closing]);

  function open(type: FormType, el: HTMLElement | null) {
    lastTrigger.current =
      el ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    if (!inHistory.current) {
      window.history.pushState(null, "");
      inHistory.current = true;
    }
    setClosing(false);
    setChoice(type);
  }

  function openFromDoor(type: FormType, el: HTMLElement) {
    // Masaüstünde form banner'ın içinde açılır; banner'ın tamamı görünsün.
    if (window.matchMedia("(min-width: 768px)").matches) window.scrollTo({ top: 0 });
    open(type, el);
  }

  function close() {
    // popstate dinleyicisi kapatmayı başlatır.
    if (inHistory.current) window.history.back();
    else setClosing(true);
  }

  useEffect(() => {
    function onPop() {
      if (!inHistory.current) return;
      inHistory.current = false;
      setClosing(true);
    }
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Zaten ana sayfadayken logo bağlantısı bir şey değiştirmez; form açıksa onu kapatır.
  const isOpen = choice !== null;
  useEffect(() => {
    if (!isOpen) return;
    function onClick(e: MouseEvent) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!(e.target instanceof Element) || !e.target.closest("a[href='/']")) return;
      e.preventDefault();
      close();
    }
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [isOpen]);

  // Sayfadaki başka bölümlerden (ör. bilgi bölümü, blog yazısı) form açma isteği.
  useEffect(() => {
    const isType = (v: unknown): v is FormType => v === "brand" || v === "creator";
    function onOpen(e: Event) {
      const type = (e as CustomEvent).detail;
      if (isType(type)) open(type, null);
    }
    // Ana sayfadayken "/#basvuru-…" bağlantıları sayfayı yeniden kurmaz; formu burada açarız.
    function onLink(e: MouseEvent) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest("a[href^='/#basvuru-']") : null;
      const type = link?.getAttribute("href")?.replace("/#basvuru-", "");
      if (!isType(type)) return;
      e.preventDefault();
      if (window.matchMedia("(min-width: 768px)").matches) window.scrollTo({ top: 0 });
      open(type, link as HTMLElement);
    }
    window.addEventListener("click", onLink, true);
    window.addEventListener("open-application", onOpen);
    const fromHash = window.location.hash.replace("#basvuru-", "");
    if (window.location.hash.startsWith("#basvuru-") && isType(fromHash) && !isHomeReload()) {
      window.setTimeout(() => open(fromHash, null), 0);
    }
    return () => {
      window.removeEventListener("click", onLink, true);
      window.removeEventListener("open-application", onOpen);
    };
  }, []);

  const locked = choice !== null;

  return (
    <div className="relative flex flex-1 flex-col ">
      <div aria-hidden={locked} className="mx-auto max-w-5xl px-5 pt-8 text-center md:pt-10">
        <h1 className="font-display text-[clamp(2rem,5.2vw,4.25rem)] leading-[1.08] font-extrabold tracking-tight">
          <En>{titleStart}</En> <span className="glitch">{titleEnd}</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-muted md:text-lg">{text}</p>
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-3 px-5 py-8 md:min-h-[26rem] md:flex-row">
        <Door
          role="brand"
          cta={brandCta}
          hint="Ürün satacağım"
          more="Markalar için neler var? ↓"
          inert={locked}
          onApply={(e) => openFromDoor("brand", e.currentTarget)}
        />
        {/* İki yarıyı birleştiren dikiş */}
        <span aria-hidden="true" className="pointer-events-none relative z-[3] -my-6 grid size-12 shrink-0 place-items-center self-center rounded-full border border-line bg-night font-display text-xl shadow-[-3px_0_0_var(--color-cyan),3px_0_0_var(--color-pink)] md:-mx-7 md:my-0">
          ×
        </span>
        <Door
          role="creator"
          cta={creatorCta}
          hint="Video çekeceğim"
          more="Creator’lar için neler var? ↓"
          inert={locked}
          onApply={(e) => openFromDoor("creator", e.currentTarget)}
        />
      </div>

      <div aria-hidden="true" className="marquee overflow-hidden border-y border-line bg-surface py-3">
        <div>
          {[0, 1].map((copy) => (
            <span key={copy} className="flex shrink-0 items-center text-xs font-extrabold tracking-[0.2em] uppercase">
              {["Ürünü göster", "Canlı yayına çık", "Bağlantıyı ekle", "Numune gönder", "Komisyonu belirle", "Siparişi paketle"].map((t, i) => (
                <span key={t} className="flex items-center">
                  <span className="px-6">{t}</span>
                  <span className={i % 2 ? "text-cyan" : "text-pink"}>✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {choice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={choice === "brand" ? "Marka başvurusu" : "Creator başvurusu"}
          data-closing={closing}
          data-type={choice}
          className={`page-sheet stage fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-night md:absolute md:z-20 md:overscroll-auto ${choice === "brand" ? "accent-pink" : "accent-cyan"}`}
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
          }}
        >
          <SlipForm type={choice} onClose={close} />
        </div>
      )}
    </div>
  );
}
