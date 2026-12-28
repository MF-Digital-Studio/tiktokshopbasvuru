"use client";

import type { RoleContent, RoleKey } from "@/content/site";
import { En } from "./en";
import { chooseRole } from "./home-content";
import { VideoEmbed } from "./video-embed";

const accent: Record<RoleKey, string> = { brand: "accent-pink", creator: "accent-cyan" };

const tabs: { key: RoleKey; label: string }[] = [
  { key: "brand", label: "Markayım" },
  { key: "creator", label: "Creator’ım" },
];

function openApplication(type: RoleKey) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Mobilde form tam ekran açılır; kullanıcı kapatınca kaldığı yerde kalsın.
  if (window.matchMedia("(min-width: 768px)").matches) {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }
  window.dispatchEvent(new CustomEvent("open-application", { detail: type }));
}

// Hangi rolün göründüğünü HomeContent belirler.
const visible: Record<RoleKey, string> = {
  brand: "hidden group-data-[view=brand]/home:block",
  creator: "hidden group-data-[view=creator]/home:block",
};

export function RoleExplainer({ roles }: { roles: RoleContent[] }) {
  return (
    <>
      {roles.map((r) => (
        <div key={r.key} className={`${visible[r.key]} ${accent[r.key]}`}>
          {/* Taraf değiştirici */}
          <div className="mb-10 inline-flex rounded-full border border-line bg-surface p-1">
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                aria-pressed={t.key === r.key}
                onClick={() => chooseRole(t.key)}
                className={`min-h-11 cursor-pointer rounded-full px-5 text-sm font-extrabold transition-colors ${t.key === r.key ? "bg-accent text-night" : "text-muted hover:text-snow"}`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <p className="text-xs font-extrabold tracking-[0.2em] text-accent uppercase">{r.eyebrow}</p>
          <h2 className="mt-4 font-display text-[clamp(2rem,5vw,4rem)] leading-[1.05] font-extrabold tracking-tight">
            <En>{r.title}</En>
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-muted">{r.text}</p>
          <button type="button" onClick={() => openApplication(r.key)} className="btn mt-8">
            {r.cta} <span aria-hidden="true">↗</span>
          </button>

          {/* Dört adımlık örnek: her adım bir dikey video karesi. Mobilde yana kaydırılır. */}
          <div className="mt-16">
            <p className="text-xs font-extrabold tracking-[0.2em] text-muted uppercase">{r.phone.label}</p>
            <ol tabIndex={0} aria-label={r.phone.label} className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pt-2 pb-4 md:grid md:grid-cols-4 md:overflow-visible">
              {r.phone.steps.map((step, i) => (
                <li key={step.scene} data-fx="tilt" className="card tilt reel reveal flex aspect-[9/14] w-[72%] shrink-0 snap-center flex-col justify-end overflow-hidden p-5 sm:w-[44%] md:w-auto">
                  <span aria-hidden="true" className="absolute top-3 right-4 left-4 h-1 overflow-hidden rounded-full bg-snow/15">
                    <span className="reel-bar block h-full bg-accent" />
                  </span>
                  <span aria-hidden="true" className="float absolute top-[12%] left-1/2 -z-10 -translate-x-1/2 font-display text-[7rem] leading-none font-extrabold text-transparent [-webkit-text-stroke:2px_var(--accent)]" style={{ animationDelay: `${-i}s` }}>
                    {i + 1}
                  </span>
                  <p className="text-[0.65rem] font-extrabold tracking-[0.15em] text-accent uppercase">{step.captionLabel}</p>
                  <h3 className="mt-2 font-display text-lg leading-tight font-extrabold">{step.scene}</h3>
                  <p className="mt-2 text-sm text-muted">{step.captionText}</p>
                </li>
              ))}
            </ol>
            <p className="mt-2 text-xs text-muted">{r.phone.note}</p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.3fr]">
            <div className="grid gap-5">
              {r.cards.map((c, i) => (
                <div key={c.title} data-fx="tilt" className="card tilt reveal flex flex-col justify-center p-7">
                  <span aria-hidden="true" className="gradient-text font-display text-sm font-extrabold">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-xl leading-snug font-extrabold">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{c.text}</p>
                </div>
              ))}
            </div>
            <div data-fx className="card reveal p-6">
              <h3 className="text-lg font-extrabold">{r.video.heading}</h3>
              <p className="mt-1 text-sm text-muted">{r.video.text}</p>
              <VideoEmbed title={r.video.title} channel={r.video.channel} youtubeId={r.video.youtubeId} />
              {r.video.youtubeId && (
                <a
                  href={`https://www.youtube.com/watch?v=${r.video.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm font-bold text-accent underline-offset-4 hover:underline"
                >
                  YouTube’da izle
                </a>
              )}
            </div>
          </div>

          <button type="button" onClick={() => openApplication(r.key)} className="btn mt-10">
            {r.cta} <span aria-hidden="true">↗</span>
          </button>
        </div>
      ))}
    </>
  );
}
