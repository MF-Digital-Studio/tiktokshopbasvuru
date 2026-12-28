"use client";

import type { RoleContent, RoleKey } from "@/content/site";
import { Art } from "./art";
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
          {/* Ürün sayfasındaki sekmeler gibi taraf değiştirici */}
          <div className="mb-10 flex gap-6 border-b border-line">
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                aria-pressed={t.key === r.key}
                onClick={() => chooseRole(t.key)}
                className={`-mb-px min-h-12 cursor-pointer border-b-4 px-1 text-lg font-extrabold ${t.key === r.key ? "border-accent" : "border-transparent text-grey hover:text-ink"}`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
            <div className="lg:sticky lg:top-8 lg:self-start">
              <h2 className="text-3xl leading-tight font-extrabold tracking-tight md:text-5xl">
                <En>{r.title}</En>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-grey">{r.text}</p>
              <Art name={r.key} className="group mt-7 aspect-[25/14] rounded-3xl" />
              <button type="button" onClick={() => openApplication(r.key)} className="btn mt-7">
                {r.cta} <span aria-hidden="true">→</span>
              </button>
            </div>

            {/* Dört adım: sırayla gelen mesajlar */}
            <div className="rounded-3xl bg-soft p-4 md:p-6">
              <p className="pb-4 text-center text-xs font-bold text-grey">{r.phone.note}</p>
              <ol aria-label={r.phone.label} className="grid gap-4">
                {r.phone.steps.map((step, i) => (
                  <li key={step.scene} className={`flex items-end gap-2 ${i % 2 ? "flex-row-reverse" : ""}`}>
                    <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-sm font-extrabold">
                      {i + 1}
                    </span>
                    <div className={`bubble transition-[translate] hover:-translate-y-1 ${i % 2 ? "bubble-me !ml-0" : ""}`}>
                      <p className={`text-xs font-bold ${i % 2 ? "text-paper/70" : "text-grey"}`}>{step.captionLabel}</p>
                      <h3 className="text-lg font-extrabold">{step.scene}</h3>
                      <p className="mt-1 text-sm">{step.captionText}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-2">
            {r.cards.map((c) => (
              <div key={c.title} className="rounded-2xl border border-line p-6 transition-[translate,border-color] hover:-translate-y-1 hover:border-accent md:p-8">
                <span aria-hidden="true" className="block h-1.5 w-10 rounded-full bg-accent" />
                <h3 className="mt-4 text-2xl font-extrabold">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-grey">{c.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid items-center gap-8 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <h3 className="text-2xl font-extrabold">{r.video.heading}</h3>
              <p className="mt-3 leading-relaxed text-grey">{r.video.text}</p>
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
        </div>
      ))}
    </>
  );
}
