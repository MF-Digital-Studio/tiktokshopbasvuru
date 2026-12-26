// Herkese açık yapılandırma. Vercel'de NEXT_PUBLIC_* olarak tanımlanır.
// GA4 kimliği boşsa analitik ve çerez bandı hiç devreye girmez.
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";
export const GSC_CODE = process.env.NEXT_PUBLIC_GSC_VERIFICATION ?? "";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://tiktokshopbasvuru.com").replace(/\/$/, "");
