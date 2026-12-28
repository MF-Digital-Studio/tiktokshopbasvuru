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

/** Elle çizilmiş gibi duran iki çizim: marka için koli, creator için telefon. */
function Doodle({ brand }: { brand: boolean }) {
  return (
    <svg viewBox="0 0 160 160" aria-hidden="true" className="follower z-[2]" fill="none" stroke="var(--color-ink)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      {brand ? (
        <>
          <path d="M28 62 82 44l52 20-55 21Z" fill="var(--color-paper)" />
          <path d="M28 62l2 55 50 24-1-56ZM134 64l-3 52-51 25" fill="var(--color-paper)" />
          <path d="m55 53 52 21v22l-9-5-8 9-1-22" fill="var(--color-cyan)" />
          <path d="M122 30l9-14M139 41l15-6M104 26l-1-17" />
        </>
      ) : (
        <>
          <path d="M55 14c20-4 40-3 52 1 5 40 5 90 1 130-18 5-36 4-54 0-4-44-3-89 1-131Z" fill="var(--color-paper)" />
          <path d="m68 58 34 21-33 23Z" fill="var(--color-pink)" />
          <path d="M72 26h18M34 52 16 42M32 86l-22 2M126 50l19-12M130 88l21 4" />
        </>
      )}
    </svg>
  );
}

/** Ekranı kaplayan bir satır. Satır o tarafın içeriğini, "Başvur" düğmesi formu açar. */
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
      className={`flood group relative flex flex-1 items-center overflow-hidden border-t-2 border-ink ${brand ? "accent-pink" : "accent-cyan"}`}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-5 py-8 md:flex-row md:items-center md:justify-between md:py-4">
        <button
          type="button"
          onClick={() => chooseRole(role)}
          className="flex cursor-pointer flex-col items-start text-left after:absolute after:inset-0 after:z-[1]"
        >
          <span className="text-base font-bold md:text-lg">{hint}</span>
          <span className="font-display text-[clamp(3.6rem,min(13vw,19vh),11rem)] leading-[1.08] uppercase transition-[translate] duration-500 group-hover:translate-x-4 motion-reduce:transition-none">
            <span className="mark group-hover:bg-none">{cta}</span>
          </span>
          <span className="mt-6 text-sm font-semibold underline underline-offset-4">{more}</span>
        </button>
        <button
          type="button"
          aria-label={brand ? "Marka başvuru formunu aç" : "Creator başvuru formunu aç"}
          onClick={onApply}
          className="btn relative z-[3] self-start text-lg md:self-center"
        >
          Başvur <span aria-hidden="true">→</span>
        </button>
      </div>
      <Doodle brand={brand} />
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
      <div aria-hidden={locked} className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-5 py-6 md:flex-row md:items-end md:justify-between">
        <h1 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.15]">
          <En>{titleStart}</En> {titleEnd}
        </h1>
        <p className="max-w-sm text-base text-grey">{text}</p>
      </div>

      <div className="flex flex-1 flex-col border-b-2 border-ink">
        <Door
          role="brand"
          cta={brandCta}
          hint="Markayım, ürünümü"
          more="Markalar için neler var?"
          inert={locked}
          onApply={(e) => openFromDoor("brand", e.currentTarget)}
        />
        <Door
          role="creator"
          cta={creatorCta}
          hint="Creator’ım, videoları"
          more="Creator’lar için neler var?"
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
          data-type={choice}
          className={`page-sheet fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-paper md:absolute md:z-20 md:overscroll-auto ${choice === "brand" ? "accent-pink" : "accent-cyan"}`}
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
