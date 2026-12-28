"use client";

import { Fragment, useEffect, useRef, useState, type MouseEventHandler } from "react";
import type { FormType } from "@/content/forms";
import { roles } from "@/content/site";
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

const accent: Record<FormType, string> = { brand: "accent-pink", creator: "accent-cyan" };

const variants: { key: FormType; label: string; note: string }[] = [
  { key: "brand", label: "Marka", note: "Ürün satacağım" },
  { key: "creator", label: "Creator", note: "Video çekeceğim" },
];

const flow = ["Başvurunu inceliyoruz", "Sana e-postayla dönüyoruz", "İlk adımı birlikte planlıyoruz"];

/** "Ürün görseli"nin yerinde duran sohbet: cevap seçmek, sağdaki seçimi de değiştirir. */
function Chat({
  choice,
  replies,
  onPick,
  onApply,
}: {
  choice: FormType | null;
  replies: Record<FormType, string>;
  onPick: (type: FormType) => void;
  onApply: MouseEventHandler<HTMLButtonElement>;
}) {
  const role = choice ? roles.find((r) => r.key === choice)! : null;
  return (
    <div className={`flex min-h-[26rem] flex-col rounded-3xl bg-soft p-4 md:p-6 ${choice ? accent[choice] : ""}`}>
      <p className="flex items-center gap-2 border-b border-line pb-3 text-sm font-bold">
        <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-ink text-xs text-paper">B</span>
        Başvuru asistanı <span className="font-medium text-grey">· otomatik sorular</span>
      </p>
      <div aria-live="polite" className="flex flex-1 flex-col justify-end gap-2.5 pt-4 text-[0.95rem]">
        <p className="bubble">Selam, TikTok Shop’ta ne yapmak istiyorsun?</p>
        {choice && role ? (
          <Fragment key={choice}>
            <p className="bubble bubble-me">{replies[choice]}</p>
            <div className="bubble" style={{ animationDelay: "0.35s" }}>
              <p>Süper. İşleyiş kabaca dört adım:</p>
              <ol className="mt-2 flex flex-wrap gap-1.5">
                {role.phone.steps.map((s, i) => (
                  <li key={s.scene} className="rounded-full bg-soft px-2.5 py-1 text-xs font-bold">
                    {i + 1}. {s.scene}
                  </li>
                ))}
              </ol>
            </div>
            <p className="bubble" style={{ animationDelay: "0.8s" }}>
              Formu şimdi açabilirim, istersen önce detaylara bak.
            </p>
            <div className="mt-1 flex flex-wrap justify-end gap-2">
              <button type="button" onClick={onApply} className="btn !min-h-11 text-sm">
                Formu aç
              </button>
              <button type="button" onClick={() => chooseRole(choice)} className="min-h-11 cursor-pointer rounded-xl bg-paper px-4 text-sm font-bold transition-colors hover:bg-ink hover:text-paper">
                Detayları göster ↓
              </button>
            </div>
          </Fragment>
        ) : (
          <>
            <p className="typing bubble" aria-hidden="true" style={{ animationDelay: "0.6s" }}>
              <span />
              <span />
              <span />
            </p>
            <div className="mt-2 flex flex-wrap justify-end gap-2">
              {variants.map((v) => (
                <button
                  key={v.key}
                  type="button"
                  onClick={() => onPick(v.key)}
                  className={`${accent[v.key]} min-h-11 cursor-pointer rounded-full border-2 border-accent bg-paper px-5 text-sm font-bold transition-[translate,background-color] hover:-translate-y-0.5 hover:bg-accent`}
                >
                  {replies[v.key]}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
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
  // Sohbette ya da seçim düğmelerinde işaretlenen taraf (form açık olmasa da).
  const [picked, setPicked] = useState<FormType | null>(null);
  const [nudge, setNudge] = useState(0);

  // Sayfanın aşağısındaki seçim ve paylaşılan "#marka / #creator" bağlantıları yukarıyı da günceller.
  useEffect(() => {
    const onChoose = (e: Event) => setPicked((e as CustomEvent<FormType>).detail);
    window.addEventListener("choose-role", onChoose);
    const id = window.setTimeout(() => {
      if (isHomeReload()) return;
      if (window.location.hash === "#marka") setPicked("brand");
      if (window.location.hash === "#creator") setPicked("creator");
    }, 0);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("choose-role", onChoose);
    };
  }, []);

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
      <div inert={locked} className="mx-auto grid w-full max-w-6xl gap-8 px-5 pt-6 pb-12 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:pt-10">
        {/* Ürün bilgisi: mobilde önce gelir */}
        <div className={`lg:order-2 ${picked ? accent[picked] : ""}`}>
          <p className="text-sm font-semibold text-grey">Başvuru · TikTok Shop</p>
          <h1 className="mt-2 text-4xl leading-tight font-extrabold tracking-tight md:text-5xl">
            <En>{titleStart}</En> {titleEnd}
          </h1>
          <p className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
            {["Ücretsiz", "Sözleşme yok", "Bağımsız ajans sitesi"].map((t) => (
              <span key={t} className="rounded-md bg-soft px-2.5 py-1.5">
                {t}
              </span>
            ))}
          </p>
          <p className="mt-4 text-lg text-grey">{text}</p>

          <fieldset key={nudge} className={`mt-6 ${nudge ? "nudge" : ""}`}>
            <legend className="text-sm font-bold">Kimsin?</legend>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {variants.map((v) => (
                <button
                  key={v.key}
                  type="button"
                  aria-pressed={picked === v.key}
                  onClick={() => setPicked(v.key)}
                  className={`${accent[v.key]} cursor-pointer rounded-2xl border-2 p-4 text-left transition-[translate,border-color] hover:-translate-y-0.5 hover:border-accent ${picked === v.key ? "border-accent bg-soft" : "border-line"}`}
                >
                  <span className="flex items-center justify-between text-lg font-extrabold">
                    {v.label}
                    <span aria-hidden="true" className={`size-4 rounded-full border-2 transition-colors ${picked === v.key ? "border-ink bg-accent" : "border-line"}`} />
                  </span>
                  <span className="text-sm text-grey">{v.note}</span>
                </button>
              ))}
            </div>
          </fieldset>
          <p aria-live="polite" className="mt-2 min-h-5 text-sm font-bold">
            {nudge > 0 && !picked ? "Önce Marka ya da Creator seç." : ""}
          </p>

          <button
            type="button"
            onClick={(e) => {
              if (picked) openFromDoor(picked, e.currentTarget);
              else setNudge((n) => n + 1);
            }}
            className="btn mt-1 w-full !py-4 text-lg"
          >
            Başvur <span aria-hidden="true">→</span>
          </button>

          <p className="mt-6 text-sm font-bold">Başvurunca ne olur?</p>
          <ol className="mt-2 divide-y divide-line border-y border-line text-sm">
            {flow.map((t, i) => (
              <li key={t} className="flex items-center gap-3 py-3">
                <span className="grid size-6 place-items-center rounded-full bg-soft text-xs font-extrabold">{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:order-1">
          <Chat
            choice={picked}
            replies={{ brand: brandCta, creator: creatorCta }}
            onPick={setPicked}
            onApply={(e) => picked && openFromDoor(picked, e.currentTarget)}
          />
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
