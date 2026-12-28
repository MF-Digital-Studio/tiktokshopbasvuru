import Link from "next/link";
import { brand, disclaimer, domain, footer, posts } from "@/content/site";
import { ApplyBar } from "./apply-bar";
import { CookieSettingsLink } from "./consent";

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2 text-base font-extrabold tracking-tight sm:gap-2.5 sm:text-lg" aria-label={`${brand}, ana sayfa`}>
      {/* Konuşma balonu biçiminde işaret */}
      <svg viewBox="0 0 36 36" className="size-9 transition-[rotate] group-hover:-rotate-12" aria-hidden="true">
        <path d="M6 4h24a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H16l-9 6v-6H6a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z" fill="var(--color-ink)" />
        <circle cx="12" cy="16" r="4" fill="var(--color-pink)" />
        <circle cx="24" cy="16" r="4" fill="var(--color-cyan)" />
      </svg>
      TikTok Shop Başvuru
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-5 py-2 sm:gap-x-6 sm:py-3">
        <Logo />
        <nav className="flex flex-wrap items-center text-sm font-bold">
          <Link href="/blog" className="rounded-lg px-2 py-2 transition-colors hover:bg-soft sm:px-3">
            Blog
          </Link>
          <Link href="/#sss" className="rounded-lg px-2 py-2 transition-colors hover:bg-soft sm:px-3">
            <span className="sm:hidden">SSS</span>
            <span className="hidden sm:inline">Sık sorulanlar</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-soft">
      <div className="mx-auto max-w-6xl px-5 pt-12">
        <p className="text-3xl leading-tight font-extrabold tracking-tight md:text-4xl">{footer.title.join(" ")}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/#basvuru-brand" className="btn accent-pink">
            {footer.brandCta}
          </Link>
          <Link href="/#basvuru-creator" className="btn accent-cyan">
            {footer.creatorCta}
          </Link>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl flex-col gap-10 border-t border-line px-5 py-10 text-sm md:flex-row md:justify-between">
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
