import type { Metadata } from "next";
import Link from "next/link";
import { brand, faq, hero, intro, posts, roleHash, tracking } from "@/content/site";
import { SITE_URL } from "@/lib/analytics";
import { JsonLd } from "@/lib/json-ld";
import { ApplyForm } from "./apply-form";
import { Checklist } from "./checklist";
import { SiteFooter, SiteHeader } from "./chrome";
import { Parcel } from "./parcel";
import { PostList } from "./post-list";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const h2 = "font-display text-4xl leading-tight font-extrabold tracking-tight md:text-5xl";
const section = "mx-auto max-w-6xl scroll-mt-6 px-5 pt-24";

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: brand, inLanguage: "tr" },
            {
              "@type": "FAQPage",
              mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
            },
          ],
        }}
      />
      <SiteHeader />
      <main className="overflow-x-clip">
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-14 md:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="stamp inline-block -rotate-2 px-3 py-1 text-xs text-post">
              <span lang="en">TikTok Shop</span> {hero.eyebrow}
            </p>
            <h1 className="mt-6 font-display text-[clamp(2.6rem,7vw,5rem)] leading-[0.98] font-extrabold tracking-tight">
              {hero.title[0]} <span className="block text-post">{hero.title[1]}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg">{hero.text}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={`#${roleHash.brand}`} className="bg-ink px-6 py-3.5 font-bold text-paper shadow-[5px_5px_0_var(--color-post)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0_var(--color-post)]">
                {hero.brandCta} →
              </a>
              <a href={`#${roleHash.creator}`} className="border-2 border-ink bg-paper px-6 py-3 font-bold shadow-[5px_5px_0_var(--color-kraft)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0_var(--color-kraft)]">
                {hero.creatorCta} →
              </a>
            </div>
          </div>
          <div className="flex justify-center">
            <Parcel />
          </div>
        </section>

        <section className={section}>
          <h2 className={`${h2} max-w-3xl`}>{intro.title}</h2>
          <p className="mt-4 max-w-2xl text-lg">{intro.text}</p>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {intro.sides.map((side) => (
              <div key={side.role} className="relative border-2 border-ink bg-paper p-7 pt-9">
                <span className="tape -top-3 left-6 -rotate-3" />
                <h3 className="font-display text-2xl font-extrabold">{side.name}</h3>
                <p className="mt-3">{side.text}</p>
                <a href={`#${roleHash[side.role]}`} className="mt-4 inline-block font-bold underline decoration-post decoration-2 underline-offset-4">
                  Bu taraftan başvur
                </a>
              </div>
            ))}
          </div>
        </section>

        <section id="surec" className={section}>
          <h2 className={h2}>{tracking.title}</h2>
          <p className="mt-3 text-lg">{tracking.text}</p>
          <ol className="mt-10 grid md:grid-cols-4">
            {tracking.stops.map((stop, i) => (
              <li key={stop.title} className="relative border-l-4 border-dashed border-ink/40 pb-8 pl-7 md:border-t-4 md:border-l-0 md:pt-8 md:pr-6 md:pb-0 md:pl-0">
                <span className="absolute top-0 -left-[1.15rem] grid size-8 place-items-center rounded-full border-2 border-ink bg-post font-mono text-sm font-bold text-paper md:-top-[1.15rem] md:left-0">
                  {i + 1}
                </span>
                <h3 className="font-display text-xl font-extrabold">{stop.title}</h3>
                <p className="mt-2 text-sm">{stop.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 border-l-4 border-post pl-4 text-sm font-semibold">{tracking.note}</p>
        </section>

        <section id="hazirlik" className={`${section} grid items-start gap-10 lg:grid-cols-[1fr_1.4fr]`}>
          <div>
            <h2 className={h2}>Kolin hazır mı?</h2>
            <p className="mt-4 text-lg">Başvurmadan önce elindekileri işaretle. İşaretlerin kaydedilmez ve bize gönderilmez.</p>
          </div>
          <Checklist />
        </section>

        <section id="basvuru" className={section}>
          {/* Bağlantı hedefleri: satıcı ve creator formu aynı yerde açılır. */}
          <span id={roleHash.brand} className="block scroll-mt-6" />
          <span id={roleHash.creator} className="block scroll-mt-6" />
          <h2 className={h2}>Başvuru formu</h2>
          <p className="mt-3 mb-8 text-lg">Tarafını seç. Yıldızlı alanlar zorunlu, diğerlerini boş bırakabilirsin.</p>
          <ApplyForm />
        </section>

        <section className={section}>
          <h2 className={`${h2} mb-10`}>Başvurmadan önce oku</h2>
          <PostList posts={posts} />
          <Link href="/blog" className="mt-8 inline-block font-bold underline decoration-post decoration-2 underline-offset-4">
            Tüm rehber yazıları
          </Link>
        </section>

        <section id="sorular" className={section}>
          <h2 className={`${h2} mb-10`}>Sık gelen sorular</h2>
          <div className="grid items-start gap-4 md:grid-cols-2">
            {faq.map(({ q, a }) => (
              <details key={q} className="group border-2 border-ink bg-paper">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-bold">
                  {q}
                  <span className="font-mono text-2xl text-post transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="border-t border-dashed border-ink/40 px-5 py-4 text-sm">{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
