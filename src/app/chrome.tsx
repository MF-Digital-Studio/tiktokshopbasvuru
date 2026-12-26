import Link from "next/link";
import { brand, disclaimer, domain, footer, posts } from "@/content/site";
import { ApplyBar } from "./apply-bar";
import { CookieSettingsLink } from "./consent";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${brand}, ana sayfa`}>
      <svg viewBox="0 0 40 40" className="size-9 shrink-0" aria-hidden="true">
        <path d="M20 3 36 11v18L20 37 4 29V11Z" fill="var(--color-kraft)" stroke="var(--color-ink)" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M4 11l16 8 16-8M20 19v18" fill="none" stroke="var(--color-ink)" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="m12 7 16 8v8" fill="none" stroke="var(--color-post)" strokeWidth="4" />
      </svg>
      <span className="font-display text-lg leading-none font-extrabold tracking-tight">
        TikTok Shop <span className="block text-post">Başvuru</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="border-b-2 border-ink bg-paper">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-3">
        <Logo />
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-semibold">
          <Link href="/blog" className="py-1 decoration-post decoration-2 underline-offset-4 hover:underline">
            Blog
          </Link>
          <Link href="/#sss" className="py-1 decoration-post decoration-2 underline-offset-4 hover:underline">
            Sık sorulanlar
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t-2 border-ink bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-3xl font-extrabold md:text-5xl">
            {footer.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm font-bold">
            <Link href="/#basvuru-brand" className="bg-post px-4 py-2.5 text-paper hover:bg-paper hover:text-ink">
              {footer.brandCta}
            </Link>
            <Link href="/#basvuru-creator" className="border-2 border-paper px-4 py-2 hover:bg-paper hover:text-ink">
              {footer.creatorCta}
            </Link>
          </div>
        </div>
        <nav aria-label="Rehberler" className="text-sm">
          <p className="font-mono font-bold uppercase">Önce biraz oku</p>
          <ul className="mt-2">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="inline-block py-1 hover:underline">
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-sm md:text-right">
          <p className="font-mono font-bold">{domain}</p>
          <p className="mt-1 text-paper/75">{disclaimer}</p>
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
