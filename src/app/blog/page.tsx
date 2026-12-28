import { brand, posts } from "@/content/site";
import { openGraph } from "@/lib/seo";
import { SiteFooter, SiteHeader } from "../chrome";
import { PostList } from "../post-list";

const title = `Rehber yazıları | ${brand}`;
const description = "TikTok Shop başvurusu öncesinde satıcılar ve creator’lar için kısa hazırlık yazıları.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: openGraph({ url: "/blog", title, description }),
};

export default function BlogIndex() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-5 pt-16">
        <h1 className="text-3xl font-extrabold tracking-tight tracking-tight md:text-5xl">Rehber yazıları</h1>
        <p className="mt-4 mb-10 text-lg text-grey">{description}</p>
        <PostList posts={posts} />
      </main>
      <SiteFooter />
    </>
  );
}
