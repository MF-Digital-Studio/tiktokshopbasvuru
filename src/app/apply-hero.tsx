"use client";

import { useEffect, useRef, useState } from "react";
import type { FormType } from "@/content/forms";
import { En } from "./en";
import { chooseRole, isHomeReload } from "./home-content";
import { Particles } from "./particles";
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

const accent: Record<FormType, string> = { brand: "accent-pink", creator: "accent-cyan" };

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
  // Üzerine gelinen taraf: nokta sahnesi o şekle dönüşür.
  const [hover, setHover] = useState<FormType | null>(null);
  // Mobilde hikâyesi oynayan ve başvurulacak taraf.
  const [side, setSide] = useState<FormType>("brand");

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
      <div inert={locked} className="flex w-full flex-1 flex-col pt-4 pb-2 text-center sm:pt-8 sm:pb-6">
        <h1 className="text-[clamp(2.4rem,6.5vw,5rem)] px-5 leading-none font-extrabold tracking-[-0.04em]">
          <En>{titleStart}</En> {titleEnd}
        </h1>
        <p className="mx-auto mt-2 max-w-xl px-5 text-base text-grey sm:mt-3 sm:text-lg">{text}</p>

        <div role="group" aria-label="Kimsin?" className="mx-5 mt-3 grid grid-cols-2 gap-1 rounded-full bg-soft p-1 sm:hidden">
          {(["brand", "creator"] as const).map((type) => (
            <button
              key={type}
              type="button"
              aria-pressed={side === type}
              onClick={() => setSide(type)}
              className={`min-h-11 cursor-pointer rounded-full text-base font-extrabold transition-colors ${accent[type]} ${side === type ? "bg-accent" : "text-grey"}`}
            >
              {type === "brand" ? "Markayım" : "Creator’ım"}
            </button>
          ))}
        </div>

        <div className="relative min-h-[14rem] flex-1 sm:min-h-[22rem]">
          <Particles focus={hover} mobileSide={side} />
        </div>

        {/* Mobil: seçili tarafa tek büyük düğme */}
        <div className={`mt-3 px-5 sm:hidden ${accent[side]}`}>
          <button type="button" onClick={(ev) => openFromDoor(side, ev.currentTarget)} className="btn w-full !rounded-2xl !py-4 text-lg">
            {side === "brand" ? "Marka olarak başvur" : "Creator olarak başvur"} <span aria-hidden="true">→</span>
          </button>
          <button type="button" onClick={() => chooseRole(side)} className="mt-1 min-h-11 cursor-pointer text-sm font-bold underline decoration-(--accent) decoration-4 underline-offset-4">
            Nasıl işliyor? ↓
          </button>
        </div>

        <div className="mx-auto hidden w-full max-w-5xl grid-cols-2 gap-3 px-5 sm:grid">
          {(
            [
              { type: "brand", name: "Markayım", sub: brandCta },
              { type: "creator", name: "Creator’ım", sub: creatorCta },
            ] as const
          ).map((o) => (
            <div key={o.type} className={accent[o.type]} onPointerEnter={() => setHover(o.type)} onPointerLeave={() => setHover(null)}>
              <button
                type="button"
                onClick={(ev) => openFromDoor(o.type, ev.currentTarget)}
                onFocus={() => setHover(o.type)}
                onBlur={() => setHover(null)}
                className="btn h-full max-h-32 w-full !justify-between !rounded-2xl !px-4 !py-4 text-left md:!px-6 md:!py-5"
              >
                <span>
                  <span className="block text-xl md:text-3xl">{o.name}</span>
                  <span className="block text-xs font-semibold sm:text-sm">{o.sub}</span>
                </span>
                <span aria-hidden="true" className="hidden text-3xl sm:block">
                  →
                </span>
              </button>
              <button type="button" onClick={() => chooseRole(o.type)} className="mt-1 min-h-11 cursor-pointer text-sm font-bold underline decoration-(--accent) decoration-4 underline-offset-4">
                Nasıl işliyor? ↓
              </button>
            </div>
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
          className={`page-sheet fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-paper md:absolute md:z-20 md:overscroll-auto ${accent[choice]}`}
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
