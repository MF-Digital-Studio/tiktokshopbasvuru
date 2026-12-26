import Link from "next/link";
import { SiteFooter, SiteHeader } from "./chrome";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-2xl px-5 pt-20 text-center">
        <p className="stamp stamp-in inline-block px-4 py-2 text-xl text-post">Adres bulunamadı</p>
        <h1 className="mt-8 font-display text-4xl font-extrabold">Bu koli yanlış yere gitmiş.</h1>
        <Link href="/" className="mt-6 inline-block bg-ink px-6 py-3 font-bold text-paper">
          Ana sayfaya dön
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
