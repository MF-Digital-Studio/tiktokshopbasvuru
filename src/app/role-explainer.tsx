"use client";

import type { RoleContent, RoleKey } from "@/content/site";
import { En } from "./en";
import { chooseRole } from "./home-content";
import { VideoEmbed } from "./video-embed";

const accent: Record<RoleKey, string> = { brand: "bg-post text-paper", creator: "bg-ink text-paper" };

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
        <div key={r.key} className={visible[r.key]}>
          <p className="stamp inline-block -rotate-2 px-3 py-1 text-xs text-post">{r.eyebrow}</p>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-none font-extrabold tracking-tight">
            <En>{r.title}</En>
          </h2>
          <p className="mt-5 max-w-2xl text-lg">{r.text}</p>

          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <button type="button" onClick={() => openApplication(r.key)} className={`${accent[r.key]} px-6 py-3.5 font-bold shadow-[5px_5px_0_var(--color-kraft)]`}>
              {r.cta}
            </button>
            <button
              type="button"
              onClick={() => chooseRole(r.key === "brand" ? "creator" : "brand")}
              className="min-h-11 font-bold underline decoration-post decoration-2 underline-offset-4"
            >
              {r.key === "brand" ? "Creator’ım, bana göre olanı göster" : "Markayım, bana göre olanı göster"}
            </button>
          </div>

          {/* Dört adımlık örnek: kargo takibi gibi okunur. */}
          <div className="mt-12 border-2 border-ink bg-paper p-6 md:p-8">
            <p className="font-mono text-xs font-bold uppercase">{r.phone.label}</p>
            <ol className="mt-8 grid md:grid-cols-4">
              {r.phone.steps.map((step, i) => (
                <li key={step.scene} className="relative border-l-4 border-dashed border-ink/40 pb-8 pl-7 last:pb-0 md:border-t-4 md:border-l-0 md:pt-8 md:pr-6 md:pb-0 md:pl-0">
                  <span className="absolute top-0 -left-[1.15rem] grid size-8 place-items-center rounded-full border-2 border-ink bg-post font-mono text-sm font-bold text-paper md:-top-[1.15rem] md:left-0">
                    {i + 1}
                  </span>
                  <h3 className="font-display text-xl font-extrabold">{step.scene}</h3>
                  <p className="mt-2 font-mono text-[0.65rem] font-bold text-post uppercase">{step.captionLabel}</p>
                  <p className="mt-1 text-sm">{step.captionText}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t border-dashed border-ink/40 pt-3 font-mono text-xs">{r.phone.note}</p>
          </div>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_1.3fr]">
            <div className="grid gap-8">
              {r.cards.map((c) => (
                <div key={c.title} className="relative border-2 border-ink bg-kraft p-6 pt-8">
                  <span aria-hidden="true" className="tape -top-3 left-6 -rotate-3" />
                  <h3 className="font-display text-2xl leading-tight font-extrabold">{c.title}</h3>
                  <p className="mt-2 text-sm">{c.text}</p>
                </div>
              ))}
            </div>
            <div className="border-2 border-ink bg-paper p-5 shadow-[8px_8px_0_var(--color-kraft)]">
              <h3 className="text-lg font-bold">{r.video.heading}</h3>
              <p className="mt-1 text-sm">{r.video.text}</p>
              <VideoEmbed title={r.video.title} channel={r.video.channel} youtubeId={r.video.youtubeId} />
              {r.video.youtubeId && (
                <a
                  href={`https://www.youtube.com/watch?v=${r.video.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm font-bold underline decoration-post decoration-2 underline-offset-4"
                >
                  YouTube’da izle
                </a>
              )}
            </div>
          </div>

          <button type="button" onClick={() => openApplication(r.key)} className={`mt-10 ${accent[r.key]} px-6 py-3.5 font-bold shadow-[5px_5px_0_var(--color-kraft)]`}>
            {r.cta}
          </button>
        </div>
      ))}
    </>
  );
}
