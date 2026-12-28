import type { Metadata } from "next";
import Link from "next/link";
import { brand, faq, hero, posts, roles, type RoleKey } from "@/content/site";
import { SITE_URL } from "@/lib/analytics";
import { JsonLd } from "@/lib/json-ld";
import { ApplyHero } from "./apply-hero";
import { Art, FaqIcon } from "./art";
import { SiteFooter, SiteHeader } from "./chrome";
import { HomeContent } from "./home-content";
import { PostList } from "./post-list";
import { RoleExplainer } from "./role-explainer";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const h2 = "text-3xl leading-tight font-extrabold tracking-tight md:text-4xl";
const section = "mx-auto max-w-6xl scroll-mt-6 px-5 pt-20";

// Yalnızca bir tarafı ilgilendiren yazılar diğer seçimde gizlenir.
const onlyFor: Record<RoleKey, string> = {
  brand: "group-data-[view=creator]/home:hidden",
  creator: "group-data-[view=brand]/home:hidden",
};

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
      <section className="flex min-h-[100svh] flex-col">
        <SiteHeader />
        <ApplyHero {...hero} />
      </section>

      <HomeContent>
        <main className="overflow-x-clip">
          <div className="group-data-[view=faq]/home:hidden">
            <section id="nedir" className={section}>
              <RoleExplainer roles={roles} />
            </section>

            <section id="blog" className={section}>
              <h2 className={`${h2} mb-10`}>Bunlar da ilgini çekebilir</h2>
              <PostList posts={posts} itemClass={(post) => (post.only ? onlyFor[post.only] : "")} />
              <Link href="/blog" className="mt-8 inline-block font-bold underline decoration-pink decoration-4 underline-offset-4">
                Tüm rehber yazıları
              </Link>
            </section>
          </div>

        <section id="sss" tabIndex={-1} className={`${section} outline-none`}>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
            <div className="lg:sticky lg:top-8 lg:self-start">
              <h2 className={h2}>Soru &amp; cevap</h2>
              <p className="mt-4 text-lg text-grey">Aklına takılanı seç, cevabı altında açılsın.</p>
              <Art name="faq" className="group mt-7 aspect-[25/14] rounded-3xl" />
            </div>
            <div className="grid content-start gap-3">
              {faq.map(({ q, a }, i) => (
                <details key={q} name="sss" open={i === 0} className="group rounded-3xl border border-line bg-paper transition-[background-color,box-shadow] open:bg-soft hover:shadow-[0_14px_30px_-20px_rgb(22_24_35/0.4)]">
                  <summary className="flex cursor-pointer list-none items-center gap-4 p-3 font-bold md:p-4">
                    <FaqIcon index={i} />
                    <span className="flex-1">{q}</span>
                    <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-ink text-xl leading-none text-paper transition-[rotate] duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="px-3 pb-4 leading-relaxed text-grey md:pr-6 md:pl-19">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        </main>
        <SiteFooter />
      </HomeContent>
    </>
  );
}
