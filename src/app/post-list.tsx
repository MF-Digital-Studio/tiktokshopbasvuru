import Link from "next/link";
import type { Post } from "@/content/site";
import { Art } from "./art";

// Yazılar mağaza kartı gibi: üstte çizim, altta ad ve açıklama.
export function PostList({ posts, itemClass }: { posts: Post[]; itemClass?: (post: Post) => string }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <Link
          key={post.slug}
          href={`/blog/${post.slug}`}
          className={`group flex flex-col overflow-hidden rounded-2xl border border-line transition-[translate,box-shadow] hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgb(22_24_35/0.35)] ${post.role === "brand" ? "accent-pink" : "accent-cyan"} ${itemClass?.(post) ?? ""}`}
        >
          <Art name={post.slug} className="aspect-[25/14]" />
          <span className="flex flex-1 flex-col p-5">
            <span className="text-xs font-bold text-grey">{post.tag}</span>
            <h3 className="mt-2 text-lg leading-snug font-extrabold">{post.title}</h3>
            <span className="mt-2 text-sm leading-relaxed text-grey">{post.text}</span>
            <span className="mt-auto pt-4 text-sm font-extrabold">
              Oku <span aria-hidden="true" className="inline-block transition-[translate] group-hover:translate-x-1.5">→</span>
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}
