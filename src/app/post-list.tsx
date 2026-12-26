import Link from "next/link";
import type { Post } from "@/content/site";

export function PostList({ posts, itemClass }: { posts: Post[]; itemClass?: (post: Post) => string }) {
  return (
    <div className="grid gap-7 md:grid-cols-3">
      {posts.map((post) => (
        <Link
          key={post.slug}
          href={`/blog/${post.slug}`}
          className={`group flex flex-col border-2 border-ink bg-paper p-6 transition-transform hover:-translate-y-1 hover:shadow-[6px_6px_0_var(--color-kraft)] ${itemClass?.(post) ?? ""}`}
        >
          <span className="font-mono text-xs font-bold text-post uppercase">{post.tag}</span>
          <h3 className="mt-3 font-display text-2xl leading-tight font-extrabold">{post.title}</h3>
          <p className="mt-3 text-sm">{post.text}</p>
          <span className="mt-auto pt-5 font-bold group-hover:underline">Oku →</span>
        </Link>
      ))}
    </div>
  );
}
