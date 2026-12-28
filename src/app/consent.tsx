"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";
import { GA_ID } from "@/lib/analytics";

const KEY = "tsb-consent";
const EVENT = "tsb-consent-change";

type Choice = "granted" | "denied" | null;

function read(): Choice {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function useChoice(): Choice | "server" {
  return useSyncExternalStore(subscribe, read, () => "server" as const);
}

function clearGaCookies() {
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0].trim();
    if (name === "_ga" || name.startsWith("_ga_") || name === "_gid") {
      document.cookie = `${name}=; Max-Age=0; path=/`;
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${location.hostname}`;
    }
  }
}

function decide(next: "granted" | "denied") {
  try {
    localStorage.setItem(KEY, next);
  } catch {}
  if (next === "denied") {
    clearGaCookies();
    // Script bu sayfada zaten yüklendiyse (önce kabul edilip sonra geri alındıysa), temiz bir durum için yenile.
    if ("dataLayer" in window) {
      location.reload();
      return;
    }
  }
  window.dispatchEvent(new Event(EVENT));
}

function reset() {
  try {
    localStorage.removeItem(KEY);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

const btn =
  "cursor-pointer rounded-full border border-line px-4 py-2 text-xs font-bold transition-colors hover:bg-snow hover:text-night";

export function Consent() {
  const choice = useChoice();
  if (!GA_ID) return null;

  return (
    <>
      {choice === "granted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
      {choice === null && (
        <div
          role="dialog"
          aria-label="Çerez tercihleri"
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-3xl border border-line bg-raised/95 p-5 text-xs leading-relaxed text-snow shadow-2xl backdrop-blur"
        >
          <p>
            Siteyi geliştirmek için Google Analytics çerezleri kullanmak
            istiyoruz. Reddedersen hiçbir analiz çerezi bırakılmaz.{" "}
            <a
              href="/gizlilik"
              className="underline underline-offset-2"
            >
              Ayrıntılar
            </a>
          </p>
          <div className="mt-3 flex gap-2">
            <button type="button" className={btn} onClick={() => decide("denied")}>
              Reddet
            </button>
            <button type="button" className={btn} onClick={() => decide("granted")}>
              Kabul et
            </button>
          </div>
        </div>
      )}
    </>
  );
}

// Alt bilgide: kullanıcı tercihini sonradan değiştirebilsin.
export function CookieSettingsLink() {
  if (!GA_ID) return null;
  return (
    <button
      type="button"
      onClick={reset}
      className="py-1.5 font-medium decoration-2 underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
    >
      Çerez tercihleri
    </button>
  );
}
