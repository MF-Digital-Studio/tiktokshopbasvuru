import Link from "next/link";
import { brand, disclaimer, domain, footer, posts } from "@/content/site";
import { ApplyBar } from "./apply-bar";
import { CookieSettingsLink } from "./consent";

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label={`${brand}, ana sayfa`}>
      {/* İki kaymış oynat üçgeni */}
      <svg viewBox="0 0 40 40" className="size-9 shrink-0 overflow-visible" aria-hidden="true" strokeWidth="3" strokeLinejoin="round">
        <path d="M9 7v24l21-12Z" fill="var(--color-cyan)" stroke="var(--color-cyan)" className="transition-transform group-hover:-translate-x-1" />
        <path d="M15 11v24l21-12Z" fill="var(--color-pink)" stroke="var(--color-pink)" className="mix-blend-screen transition-transform group-hover:translate-x-1" />
      </svg>
      <span className="font-display text-sm leading-tight font-extrabold tracking-tight">
        TikTok Shop <span className="gradient-text block">Başvuru</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="border-b border-line bg-night/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-3">
        <Logo />
        <nav className="flex flex-wrap items-center gap-1 text-sm font-bold">
          <Link href="/blog" className="rounded-full px-3 py-2 text-muted sm:px-4 transition-colors hover:bg-raised hover:text-snow">
            Blog
          </Link>
          <Link href="/#sss" className="rounded-full px-3 py-2 text-muted sm:px-4 transition-colors hover:bg-raised hover:text-snow">
            Sık sorulanlar
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-28 border-t border-line bg-surface">
      <div aria-hidden="true" className="h-1 bg-gradient-to-r from-cyan via-night to-pink" />
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-2xl leading-snug font-extrabold md:text-4xl">
            {footer.title.map((line, i) => (
              <span key={line} className={`block ${i ? "gradient-text" : ""}`}>
                {line}
              </span>
            ))}
          </p>
          <div className="mt-7 flex flex-wrap gap-4 text-sm">
            <Link href="/#basvuru-brand" className="btn accent-pink">
              {footer.brandCta}
            </Link>
            <Link href="/#basvuru-creator" className="btn accent-cyan">
              {footer.creatorCta}
            </Link>
          </div>
        </div>
        <nav aria-label="Rehberler" className="text-sm">
          <p className="text-xs font-extrabold tracking-[0.2em] text-muted uppercase">Önce biraz oku</p>
          <ul className="mt-2">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="inline-block py-1 transition-[translate,color] hover:translate-x-1 hover:text-cyan">
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-sm md:text-right">
          <p className="font-extrabold">{domain}</p>
          <p className="mt-1 text-muted">{disclaimer}</p>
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
