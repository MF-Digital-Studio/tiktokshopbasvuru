import Link from "next/link";
import type { Post } from "@/content/site";

// Yazılar mağaza kartı gibi: üstte renkli "görsel", altta ad ve açıklama.
export function PostList({ posts, itemClass }: { posts: Post[]; itemClass?: (post: Post) => string }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <Link
          key={post.slug}
          href={`/blog/${post.slug}`}
          className={`group flex flex-col overflow-hidden rounded-2xl border border-line transition-[translate,box-shadow] hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgb(22_24_35/0.35)] ${post.role === "brand" ? "accent-pink" : "accent-cyan"} ${itemClass?.(post) ?? ""}`}
        >
          <span aria-hidden="true" className="relative block h-36 overflow-hidden bg-soft">
            <span className="absolute top-1/2 left-1/2 size-20 -translate-x-1/2 -translate-y-1/2 rotate-12 rounded-2xl bg-accent transition-[rotate,scale] duration-500 group-hover:-rotate-12 group-hover:scale-125" />
            <span className="absolute top-1/2 left-1/2 size-20 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-ink transition-[scale] duration-500 group-hover:scale-75" />
          </span>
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
