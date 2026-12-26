import Link from "next/link";
import { notFound } from "next/navigation";
import { brand, posts, roleHash } from "@/content/site";
import { SITE_URL } from "@/lib/analytics";
import { JsonLd } from "@/lib/json-ld";
import { openGraph } from "@/lib/seo";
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
      <Link key={i} href={match[2]} className="font-bold underline decoration-post decoration-2 underline-offset-4">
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
          <Link href="/blog" className="text-sm font-bold underline underline-offset-4">
            ← Tüm yazılar
          </Link>
          <p className="mt-8 font-mono text-xs font-bold text-post uppercase">{post.tag}</p>
          <h1 className="mt-3 font-display text-[clamp(2.2rem,6vw,3.5rem)] leading-[1.05] font-extrabold tracking-tight">{post.title}</h1>
          <p className="mt-5 text-lg">{post.text}</p>
          <div className="mt-10 border-2 border-ink bg-paper p-6 md:p-10">
            {post.sections.map((s) => (
              <section key={s.heading} className="mb-8 last:mb-0">
                <h2 className="font-display text-2xl font-extrabold">{s.heading}</h2>
                <p className="mt-3 leading-relaxed">{linked(s.text)}</p>
              </section>
            ))}
            <p className="mt-8 border-t-2 border-dashed border-ink/40 pt-4 text-sm">
              Kaynak:{" "}
              <a href={post.source.url} target="_blank" rel="noopener" className="underline underline-offset-4">
                {post.source.label}
              </a>{" "}
              (İngilizce) · Güncellendi: <time dateTime={post.updated}>{dateFormat.format(new Date(post.updated))}</time>
            </p>
          </div>
          <Link href={`/#${roleHash[post.role]}`} className="mt-8 inline-block bg-ink px-6 py-3.5 font-bold text-paper hover:bg-post">
            {post.role === "brand" ? "Satıcı başvurusuna geç" : "Creator başvurusuna geç"} →
          </Link>
        </article>
        <aside className="mx-auto max-w-6xl px-5 pt-20">
          <h2 className="mb-6 font-display text-3xl font-extrabold">Diğer yazılar</h2>
          <PostList posts={posts.filter((p) => p.slug !== post.slug)} />
        </aside>
      </main>
      <SiteFooter />
    </>
  );
}
