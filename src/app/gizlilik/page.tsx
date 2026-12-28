import { notice } from "@/content/legal";
import { brand } from "@/content/site";
import { SiteFooter, SiteHeader } from "../chrome";

export const metadata = {
  title: `Gizlilik ve aydınlatma metni | ${brand}`,
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-2xl px-5 pt-12 text-sm leading-relaxed text-muted">
        <h1 className="font-display text-2xl font-extrabold text-snow">{notice.title}</h1>
        <p className="mt-4 mb-8">{notice.intro}</p>
        {notice.sections.map((s) => (
          <section key={s.heading} className="mb-6">
            <h2 className="mb-1 font-bold text-snow">{s.heading}</h2>
            {s.paragraphs?.map((p) => (
              <p key={p} className="mt-1">
                {p}
              </p>
            ))}
            {s.items && (
              <ul className="mt-1 list-disc space-y-0.5 pl-5">
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </main>
      <SiteFooter />
    </>
  );
}
