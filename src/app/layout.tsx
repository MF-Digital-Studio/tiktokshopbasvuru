import type { Metadata } from "next";
import "./globals.css";
import { brand } from "@/content/site";
import { GSC_CODE, SITE_URL } from "@/lib/analytics";
import { Consent } from "./consent";
import { fontVariables } from "./fonts";
import { Fx } from "./fx";

const title = "TikTok Shop Başvuru | Satıcı ve Creator Başvuru Formu";
const description =
  "TikTok Shop’ta satış yapmak ya da creator olarak komisyon kazanmak için hazırlık listesini gözden geçir ve başvurunu birkaç adımda gönder. Bağımsız ajans sitesidir.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...(GSC_CODE ? { verification: { google: GSC_CODE } } : {}),
  title,
  description,
  applicationName: brand,
  openGraph: { type: "website", locale: "tr_TR", siteName: brand, title, description },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${fontVariables} antialiased`} data-scroll-behavior="smooth">
      <body className="font-sans">
        <div aria-hidden="true" className="progress pointer-events-none fixed inset-x-0 top-0 z-[60] h-1 scale-x-0 bg-gradient-to-r from-cyan to-pink" />
        <Fx />
        {children}
        <Consent />
      </body>
    </html>
  );
}
