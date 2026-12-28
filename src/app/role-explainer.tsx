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
          <div className="mb-12 flex gap-8 border-b-2 border-ink">
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                aria-pressed={t.key === r.key}
                onClick={() => chooseRole(t.key)}
                className={`-mb-0.5 min-h-12 cursor-pointer border-b-8 font-display text-2xl uppercase ${t.key === r.key ? "border-accent" : "border-transparent text-grey hover:border-ink hover:text-ink"}`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h2 className="font-display text-[clamp(3rem,9vw,7.5rem)] leading-[1.08] uppercase">
              <En>{r.title}</En>
            </h2>
            <div>
              <p className="text-lg leading-relaxed">{r.text}</p>
              <button type="button" onClick={() => openApplication(r.key)} className="btn mt-6">
                {r.cta} <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          {/* Dört adımlık örnek: her adım bir satır. */}
          <div className="mt-20">
            <p className="pb-3 font-bold">{r.phone.note}</p>
            <ol aria-label={r.phone.label} className="border-b-2 border-ink">
              {r.phone.steps.map((step, i) => (
                <li key={step.scene} className="group grid grid-cols-[3.5rem_1fr] items-center gap-x-5 border-t-2 border-ink py-6 transition-colors duration-300 hover:bg-ink hover:text-paper md:grid-cols-[8rem_1fr_1.2fr] md:px-4">
                  <span aria-hidden="true" className="row-span-2 font-display text-5xl leading-none group-hover:text-accent md:row-span-1 md:text-8xl">
                    {i + 1}
                  </span>
                  <h3 className="font-display text-3xl leading-[1.15] uppercase md:text-5xl">{step.scene}</h3>
                  <p className="mt-2 md:mt-0">
                    <strong className="block text-sm">{step.captionLabel}</strong>
                    {step.captionText}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-20 grid border-2 border-ink md:grid-cols-2">
            {r.cards.map((c, i) => (
              <div key={c.title} className={`p-7 md:p-12 ${i ? "border-t-2 border-ink md:border-t-0 md:border-l-2" : "bg-accent"}`}>
                <h3 className="font-display text-3xl leading-[1.15] uppercase md:text-4xl">{c.title}</h3>
                <p className="mt-4 text-lg leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 grid gap-8 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <h3 className="font-display text-3xl leading-[1.15] uppercase md:text-4xl">{r.video.heading}</h3>
              <p className="mt-4 leading-relaxed">{r.video.text}</p>
              {r.video.youtubeId && (
                <a
                  href={`https://www.youtube.com/watch?v=${r.video.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block font-bold underline decoration-(--accent) decoration-4 underline-offset-4"
                >
                  YouTube’da izle
                </a>
              )}
            </div>
            <VideoEmbed title={r.video.title} channel={r.video.channel} youtubeId={r.video.youtubeId} />
          </div>

          <button type="button" onClick={() => openApplication(r.key)} className="btn mt-14 w-full !py-5 font-display text-2xl font-normal uppercase md:text-4xl">
            {r.cta} <span aria-hidden="true">→</span>
          </button>
        </div>
      ))}
    </>
  );
}
