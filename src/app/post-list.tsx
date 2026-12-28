import Link from "next/link";
import type { Post } from "@/content/site";

export function PostList({ posts, itemClass }: { posts: Post[]; itemClass?: (post: Post) => string }) {
  return (
    <div className="border-b-2 border-ink">
      {posts.map((post) => (
        <Link
          key={post.slug}
          href={`/blog/${post.slug}`}
          className={`flood group grid gap-2 border-t-2 border-ink py-7 md:grid-cols-[10rem_1fr_1fr_3rem] md:items-center md:gap-8 md:px-4 ${post.role === "brand" ? "accent-pink" : "accent-cyan"} ${itemClass?.(post) ?? ""}`}
        >
          <span className="font-bold">{post.tag}</span>
          <h3 className="font-display text-2xl leading-[1.2] uppercase md:text-3xl">{post.title}</h3>
          <p className="leading-relaxed">{post.text}</p>
          <span aria-hidden="true" className="text-3xl transition-transform group-hover:translate-x-2">→</span>
        </Link>
      ))}
    </div>
  );
}
