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
          <h2 className={`${h2} mb-10`}>Soru &amp; cevap</h2>
          <div className="mx-auto max-w-3xl rounded-3xl bg-soft p-3 md:p-6">
            {faq.map(({ q, a }) => (
              <details key={q} className="group py-1.5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 ml-auto w-fit max-w-[92%] rounded-[1.25rem_1.25rem_0.35rem_1.25rem] bg-ink px-4 py-3 font-bold text-paper transition-[translate] hover:-translate-y-0.5">
                  {q}
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-paper text-lg leading-none text-ink transition-[rotate,background-color] duration-300 group-open:rotate-45 group-open:bg-pink group-hover:bg-cyan">+</span>
                </summary>
                <p className="mt-2 w-fit max-w-[85%] rounded-[1.25rem_1.25rem_1.25rem_0.35rem] bg-paper px-4 py-3 leading-relaxed shadow-sm">{a}</p>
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
