import Link from "next/link";
import { notFound } from "next/navigation";
import { brand, posts } from "@/content/site";
import { SITE_URL } from "@/lib/analytics";
import { JsonLd } from "@/lib/json-ld";
import { openGraph } from "@/lib/seo";
import { Art } from "../../art";
import { SiteFooter, SiteHeader } from "../../chrome";
import { PostList } from "../../post-list";

type Props = { params: Promise<{ slug: string }> };

const dateFormat = new Intl.DateTimeFormat("tr", { dateStyle: "long", timeZone: "UTC" });

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  const title = `${post.title} | ${brand}`;
  return {
    title,
    description: post.text,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: openGraph({ type: "article", url: `/blog/${post.slug}`, title, description: post.text }),
  };
}

/** [etiket](/yol) yazımını site içi bağlantıya çevirir. */
function linked(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return match ? (
      <Link key={i} href={match[2]} className="font-bold underline decoration-pink decoration-4 underline-offset-4">
        {match[1]}
      </Link>
    ) : (
      part
    );
  });
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const url = `${SITE_URL}/blog/${post.slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.text,
          inLanguage: "tr",
          datePublished: post.published,
          dateModified: post.updated,
          author: { "@type": "Organization", name: brand, url: `${SITE_URL}/` },
          mainEntityOfPage: url,
        }}
      />
      <SiteHeader />
      <main>
        <article className="mx-auto max-w-3xl px-5 pt-14">
          <Link href="/blog" className="text-sm font-bold text-grey hover:text-ink">
            ← Tüm yazılar
          </Link>
          <p className="mt-8 text-xs font-extrabold tracking-[0.2em] uppercase">{post.tag}</p>
          <h1 className="mt-3 text-[clamp(1.8rem,4.5vw,3rem)] leading-[1.15] font-extrabold tracking-tight">{post.title}</h1>
          <p className="mt-5 text-lg text-grey">{post.text}</p>
          <Art name={post.slug} className="group mt-8 aspect-[25/14] rounded-3xl" />
          <div className="mt-10 rounded-3xl border border-line bg-paper p-6 md:p-10">
            {post.sections.map((s) => (
              <section key={s.heading} className="mb-8 last:mb-0">
                <h2 className="text-lg leading-snug font-extrabold tracking-tight">{s.heading}</h2>
                <p className="mt-3 leading-relaxed text-grey">{linked(s.text)}</p>
              </section>
            ))}
            <p className="mt-8 border-t border-line pt-4 text-sm text-grey">
              Kaynak:{" "}
              <a href={post.source.url} target="_blank" rel="noopener" className="underline underline-offset-4">
                {post.source.label}
              </a>{" "}
              (İngilizce) · Güncellendi: <time dateTime={post.updated}>{dateFormat.format(new Date(post.updated))}</time>
            </p>
          </div>
          <Link href={`/#basvuru-${post.role}`} className="btn mt-10">
            {post.role === "brand" ? "Marka başvurusuna geç" : "Creator başvurusuna geç"} →
          </Link>
        </article>
        <aside className="mx-auto max-w-6xl px-5 pt-20">
          <h2 className="mb-6 text-2xl font-extrabold tracking-tight">Diğer yazılar</h2>
          <PostList posts={posts.filter((p) => p.slug !== post.slug)} />
        </aside>
      </main>
      <SiteFooter />
    </>
  );
}
