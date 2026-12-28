import Link from "next/link";
import { brand, disclaimer, domain, footer, posts } from "@/content/site";
import { ApplyBar } from "./apply-bar";
import { CookieSettingsLink } from "./consent";

export function Logo() {
  return (
    <Link href="/" className="group font-display text-2xl leading-none uppercase" aria-label={`${brand}, ana sayfa`}>
      <span lang="en" className="normal-case">TikTok Shop</span> <span className="inline-block bg-ink px-1.5 pt-1 text-paper transition-[rotate,background-color] group-hover:-rotate-3 group-hover:bg-pink">Başvuru</span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="border-b-2 border-ink">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3">
        <Logo />
        <nav className="flex flex-wrap items-center font-bold">
          <Link href="/blog" className="px-2 py-2 underline-offset-8 decoration-4 hover:underline sm:px-3 decoration-pink">
            Blog
          </Link>
          <Link href="/#sss" className="px-2 py-2 underline-offset-8 decoration-4 hover:underline sm:px-3 decoration-cyan">
            Sık sorulanlar
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-28 border-t-2 border-ink bg-pink">
      <div className="mx-auto max-w-7xl px-5 pt-14">
        <p className="font-display text-[clamp(3rem,10vw,9rem)] leading-[1.08] uppercase">
          {footer.title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/#basvuru-brand" className="btn accent-pink !bg-paper !text-ink hover:!bg-ink hover:!text-paper">
            {footer.brandCta}
          </Link>
          <Link href="/#basvuru-creator" className="btn accent-cyan">
            {footer.creatorCta}
          </Link>
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-7xl flex-col gap-10 border-t-2 border-ink px-5 py-10 font-semibold md:flex-row md:justify-between">
        <nav aria-label="Rehberler" className="text-sm">
          <p className="font-extrabold">Önce biraz oku</p>
          <ul className="mt-2">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="inline-block py-1 underline-offset-4 hover:underline">
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-sm md:text-right">
          <p className="font-extrabold">{domain}</p>
          <p className="mt-1">{disclaimer}</p>
          <div className="mt-2 flex gap-4 md:justify-end">
            <Link href="/gizlilik" className="underline underline-offset-4">
              Gizlilik
            </Link>
            <CookieSettingsLink />
          </div>
        </div>
      </div>
      <ApplyBar />
    </footer>
  );
}
