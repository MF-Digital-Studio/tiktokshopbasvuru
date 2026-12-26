# tiktokshopbasvuru

tiktokshopbasvuru.com: Next.js (App Router), TypeScript, Tailwind CSS.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Ortam değişkenleri (Vercel)

| Ad | Ne için |
| --- | --- |
| `RESEND_API_KEY` | Başvuru e-postasını göndermek |
| `APPLICATION_TO_EMAIL` | Başvuruların gideceği adres |
| `MAIL_FROM` | Gönderen adres (Resend'de doğrulanmış alan adı) |
| `NEXT_PUBLIC_SITE_URL` | Varsayılan `https://tiktokshopbasvuru.com` |
| `NEXT_PUBLIC_GA_ID` | Google Analytics (boşsa kapalı) |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Search Console doğrulaması |

Yerelde anahtar yokken form gönderimi taklit edilir ve konsola yazılır.
Canlıda ilk iki değişken yoksa form hata verir.
