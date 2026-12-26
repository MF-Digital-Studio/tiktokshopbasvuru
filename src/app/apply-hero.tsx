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

/** Kolinin içinden çıkanlar: marka için ürünler, creator için telefon. */
function DoorArt({ brand }: { brand: boolean }) {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true" className="mx-auto w-full max-w-64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      {brand ? (
        <>
          <path d="M30 62h140v46H30z" fill="var(--color-paper)" />
          <path d="M30 62 14 44h56l16 18M170 62l16-18h-56l-16 18" />
          <path d="M62 62V34h24v28M70 34v-9h8v9" />
          <path d="M104 62V44c0-6 24-6 24 0v18" fill="var(--color-post)" />
          <path d="M86 85h28" />
        </>
      ) : (
        <>
          <rect x="72" y="6" width="56" height="108" rx="10" />
          <path d="M92 16h16" />
          <path d="m90 44 26 16-26 16z" fill="var(--color-post)" />
          <path d="M40 40 26 32M38 62H20M40 84l-14 8M160 40l14-8M162 62h18M160 84l14 8" />
        </>
      )}
    </svg>
  );
}

/** Bir taraf = bir koli. "Başvur" etiketi formu, kolinin geri kalanı o tarafın içeriğini açar. */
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
      className={`group relative flex flex-1 flex-col justify-between gap-6 border-2 border-ink p-6 pt-12 transition-transform hover:-translate-y-1.5 motion-reduce:transition-none md:p-9 md:pt-14 ${
        brand ? "bg-kraft shadow-[8px_8px_0_var(--color-ink)]" : "bg-ink text-paper shadow-[8px_8px_0_var(--color-post)]"
      }`}
    >
      {/* Koli bandı */}
      <span aria-hidden="true" className="tape top-0 left-1/2 !h-8 !w-24 -translate-x-1/2" />
      <div className="flex items-start justify-between gap-3">
        <p className="stamp -rotate-3 px-2 py-1 text-[0.65rem]">{hint}</p>
        <button
          type="button"
          aria-label={brand ? "Marka başvuru formunu aç" : "Creator başvuru formunu aç"}
          onClick={onApply}
          className="relative z-[1] flex cursor-pointer flex-col items-start border-2 border-ink bg-paper px-4 py-2 text-left font-mono text-ink shadow-[4px_4px_0_var(--color-post)] hover:bg-post hover:text-paper"
        >
          <span className="text-sm font-bold uppercase">Başvur →</span>
          <span aria-hidden="true" className="mt-1 h-3 w-20 bg-[repeating-linear-gradient(90deg,currentColor_0_2px,transparent_2px_4px,currentColor_4px_7px,transparent_7px_9px)]" />
        </button>
      </div>
      <DoorArt brand={brand} />
      <button
        type="button"
        onClick={() => chooseRole(role)}
        className="flex cursor-pointer flex-col items-start text-left after:absolute after:inset-0"
      >
        <span className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-none font-extrabold tracking-tight">{cta}</span>
        <span className="mt-3 border-b-4 border-post pb-0.5 text-sm font-bold">{more}</span>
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
    <div className="relative flex flex-1 flex-col md:[perspective:1800px]">
      <div aria-hidden={locked} className="mx-auto max-w-4xl px-5 pt-10 text-center md:pt-12">
        <h1 className="font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02] font-extrabold tracking-tight">
          <En>{titleStart}</En> <span className="text-post">{titleEnd}</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg">{text}</p>
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-5 py-10 md:min-h-[22rem] md:flex-row">
        <Door
          role="brand"
          cta={brandCta}
          hint="satış yapmak istiyorum"
          more="Markalar için neler var? ↓"
          inert={locked}
          onApply={(e) => openFromDoor("brand", e.currentTarget)}
        />
        <Door
          role="creator"
          cta={creatorCta}
          hint="komisyon kazanmak istiyorum"
          more="Creator’lar için neler var? ↓"
          inert={locked}
          onApply={(e) => openFromDoor("creator", e.currentTarget)}
        />
      </div>

      {choice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={choice === "brand" ? "Marka başvurusu" : "Creator başvurusu"}
          data-closing={closing}
          className="page-sheet fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-paper text-ink md:absolute md:z-20 md:overscroll-auto"
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
          }}
        >
          <div className="relative min-h-full">
            <span aria-hidden="true" className="slip-rules absolute inset-0" />
            <SlipForm type={choice} onClose={close} />
          </div>
        </div>
      )}
    </div>
  );
}
