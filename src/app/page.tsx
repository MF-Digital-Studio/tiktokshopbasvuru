import type { Metadata } from "next";
import Link from "next/link";
import { brand, faq, hero, posts, roles, type RoleKey } from "@/content/site";
import { SITE_URL } from "@/lib/analytics";
import { JsonLd } from "@/lib/json-ld";
import { ApplyHero } from "./apply-hero";
import { SiteFooter, SiteHeader } from "./chrome";
import { HomeContent } from "./home-content";
import { PostList } from "./post-list";
import { RoleExplainer } from "./role-explainer";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const h2 = "font-display text-[clamp(2.6rem,6vw,5rem)] leading-[1.12] uppercase";
const section = "mx-auto max-w-7xl scroll-mt-6 px-5 pt-24";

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
              <h2 className={`${h2} mb-10`}>Rehber yazıları</h2>
              <PostList posts={posts} itemClass={(post) => (post.only ? onlyFor[post.only] : "")} />
              <Link href="/blog" className="mt-8 inline-block font-bold underline decoration-pink decoration-4 underline-offset-4">
                Tüm rehber yazıları
              </Link>
            </section>
          </div>

        <section id="sss" tabIndex={-1} className={`${section} outline-none`}>
          <h2 className={`${h2} mb-10`}>Sık sorulanlar</h2>
          <div className="border-b-2 border-ink">
            {faq.map(({ q, a }) => (
              <details key={q} className="group border-t-2 border-ink">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold md:text-2xl">
                  {q}
                  <span className="grid size-10 shrink-0 place-items-center border-2 border-ink text-2xl transition-[rotate,background-color] duration-300 group-open:rotate-45 group-open:bg-pink group-hover:bg-cyan">+</span>
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </section>
        </main>
        <SiteFooter />
      </HomeContent>
    </>
  );
}
