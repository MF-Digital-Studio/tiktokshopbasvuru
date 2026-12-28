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

const h2 = "reveal font-display text-3xl leading-tight font-extrabold tracking-tight md:text-5xl";
const section = "mx-auto max-w-6xl scroll-mt-6 px-5 pt-24";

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
      <section className="stage flex min-h-[100svh] flex-col">
        <SiteHeader />
        <ApplyHero {...hero} />
      </section>

      <HomeContent>
        <main className="stage overflow-x-clip">
          <div className="group-data-[view=faq]/home:hidden">
            <section id="nedir" className={section}>
              <RoleExplainer roles={roles} />
            </section>

            <section id="blog" className={section}>
              <h2 className={`${h2} mb-10`}>Rehber yazıları</h2>
              <PostList posts={posts} itemClass={(post) => (post.only ? onlyFor[post.only] : "")} />
              <Link href="/blog" className="mt-8 inline-block font-bold text-cyan underline-offset-4 hover:underline">
                Tüm rehber yazıları
              </Link>
            </section>
          </div>

        <section id="sss" tabIndex={-1} className={`${section} outline-none`}>
          <h2 className={`${h2} mb-10`}>Sık sorulanlar</h2>
          <div className="grid items-start gap-4 md:grid-cols-2">
            {faq.map(({ q, a }) => (
              <details key={q} data-fx className="card group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-bold">
                  {q}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-xl text-accent transition-transform duration-300 group-open:rotate-45 group-hover:bg-raised">+</span>
                </summary>
                <p className="px-6 pb-5 text-sm leading-relaxed text-muted">{a}</p>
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
