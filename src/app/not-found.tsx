import Link from "next/link";
import { SiteFooter, SiteHeader } from "./chrome";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-2xl px-5 pt-20 text-center">
        <p className="glitch font-display text-7xl font-extrabold">404</p>
        <h1 className="mt-8 font-display text-2xl font-extrabold">Bu video akıştan kaldırılmış.</h1>
        <Link href="/" className="btn mt-8">
          Ana sayfaya dön
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
