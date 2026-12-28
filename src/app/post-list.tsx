import Link from "next/link";
import type { Post } from "@/content/site";

export function PostList({ posts, itemClass }: { posts: Post[]; itemClass?: (post: Post) => string }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {posts.map((post) => (
        <Link
          key={post.slug}
          href={`/blog/${post.slug}`}
          data-fx="tilt"
          className={`card tilt reveal group flex flex-col p-7 ${post.role === "brand" ? "accent-pink" : "accent-cyan"} ${itemClass?.(post) ?? ""}`}
        >
          <span className="text-xs font-extrabold tracking-[0.2em] text-accent uppercase">{post.tag}</span>
          <h3 className="mt-4 font-display text-lg leading-snug font-extrabold">{post.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">{post.text}</p>
          <span className="mt-auto pt-6 text-sm font-extrabold">
            Oku <span className="inline-block text-accent transition-transform group-hover:translate-x-2">→</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
