import type { ReactNode } from "react";

// Siteye özel çizimler. Hepsi aynı dilde: düz renkler, yumuşak gölge, TikTok pembesi ve turkuazı.
const PINK = "#fe2c55";
const CYAN = "#25f4ee";
const INK = "#161823";
const PAPER = "#fff";
const SAND = "#f1c99b";
const SAND_DARK = "#d9a873";

export type ArtName = "faq" | "brand" | "creator" | "satici-basvurusu-oncesi-hazirlik" | "ilk-urun-videosu-nasil-cekilir" | "canli-satis-yayini-kontrol-listesi";

/** Üzerine gelince (kart `group` ise) hafifçe yerinden oynayan parça. */
const float = "transition-transform duration-500 ease-out group-hover:-translate-y-2";

const Shadow = ({ x, w }: { x: number; w: number }) => <ellipse cx={x} cy={206} rx={w} ry={7} fill={INK} opacity={0.1} />;

const Heart = ({ x, y, s, color = PINK }: { x: number; y: number; s: number; color?: string }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} fill={color} d="M0 9C-9 3-12-1-11-5c1-6 8-7 11-2 3-5 10-4 11 2 1 4-2 8-11 14Z" />
);

/** Koli: ön yüz, yan yüz, kapak ve bant. */
const Parcel = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 24 50 4l50 20-50 20Z" fill={SAND} />
    <path d="M0 24l50 20v54L0 78Z" fill={SAND_DARK} />
    <path d="M100 24 50 44v54l50-20Z" fill="#c8945c" />
    <path d="M22 15l50 20v20l-10 4V39L12 19Z" fill={PINK} />
    <path d="m62 66 26-10v14L62 80Z" fill={PAPER} />
  </g>
);

const scenes: Record<ArtName, { bg: string; body: ReactNode }> = {
  // Soru ve cevap balonları.
  faq: {
    bg: "#eeeefc",
    body: (
      <>
        <Shadow x={200} w={130} />
        <g className={float}>
          <path d="M58 34h170a22 22 0 0 1 22 22v62a22 22 0 0 1-22 22h-112l-42 34 8-34H58a22 22 0 0 1-22-22V56a22 22 0 0 1 22-22Z" fill={INK} />
          <path d="M122 70c0-28 44-28 44-2 0 18-22 17-22 35" fill="none" stroke={PAPER} strokeWidth="11" strokeLinecap="round" />
          <circle cx="144" cy="122" r="7" fill={CYAN} />
        </g>
        <path d="M230 96h112a20 20 0 0 1 20 20v46a20 20 0 0 1-20 20h-10l8 26-36-26h-74a20 20 0 0 1-20-20v-46a20 20 0 0 1 20-20Z" fill={PINK} />
        {[252, 286, 320].map((x, i) => (
          <circle key={x} cx={x} cy={139} r="10" fill={PAPER} opacity={[1, 0.75, 0.5][i]} />
        ))}
        <Heart x={318} y={48} s={1.8} />
        <Heart x={352} y={74} s={1} color={INK} />
        <circle cx="52" cy="184" r="10" fill={CYAN} />
        <circle cx="284" cy="38" r="7" fill={CYAN} />
      </>
    ),
  },
  // Hazırlık listesi, koli ve ürün.
  "satici-basvurusu-oncesi-hazirlik": {
    bg: "#ffe9ee",
    body: (
      <>
        <Shadow x={130} w={62} />
        <Shadow x={265} w={72} />
        <g className={float}>
          <rect x="72" y="38" width="112" height="150" rx="12" fill={INK} />
          <rect x="80" y="50" width="96" height="130" rx="6" fill={PAPER} />
          <rect x="108" y="30" width="40" height="18" rx="6" fill={CYAN} />
          {[72, 100, 128, 156].map((y, i) => (
            <g key={y}>
              <rect x="90" y={y - 8} width="16" height="16" rx="4" fill={i < 3 ? PINK : "#e4e4ea"} />
              {i < 3 && <path d={`m94 ${y}l3 4 6-7`} fill="none" stroke={PAPER} strokeWidth="2.5" />}
              <rect x="114" y={y - 4} width={[48, 38, 52, 30][i]} height="8" rx="4" fill="#c9cad3" />
            </g>
          ))}
        </g>
        <Parcel x={215} y={104} />
        <g className={float}>
          <rect x="322" y="142" width="34" height="62" rx="9" fill={CYAN} />
          <rect x="330" y="128" width="18" height="16" rx="4" fill={INK} />
          <rect x="328" y="162" width="22" height="24" rx="4" fill={PAPER} />
        </g>
        <Parcel x={238} y={52} s={0.52} />
      </>
    ),
  },
  // Tripodda telefon, kadrajda ürün.
  "ilk-urun-videosu-nasil-cekilir": {
    bg: "#e2fdfc",
    body: (
      <>
        <Shadow x={150} w={60} />
        <Shadow x={290} w={52} />
        <path d="M150 160 112 206M150 160l38 46M150 150v56" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <g className={float}>
          <rect x="112" y="26" width="76" height="138" rx="14" fill={INK} />
          <rect x="118" y="34" width="64" height="122" rx="8" fill={PAPER} />
          <path d="M132 118h36l-4-40h-28Z" fill={PINK} />
          <path d="M142 80v-8a8 8 0 0 1 16 0v8" fill="none" stroke={INK} strokeWidth="3.5" />
          <circle cx="168" cy="48" r="5" fill={PINK} />
          <rect x="126" y="134" width="48" height="10" rx="5" fill={CYAN} />
        </g>
        <rect x="248" y="170" width="86" height="34" rx="8" fill={INK} />
        <g className={float}>
          <path d="M262 170h58l-7-70h-44Z" fill={PINK} />
          <path d="M278 104V92a13 13 0 0 1 26 0v12" fill="none" stroke={INK} strokeWidth="6" />
          <circle cx="291" cy="138" r="11" fill={PAPER} />
        </g>
        <path d="m205 70 22-8M208 94h24M205 118l22 8" stroke={INK} strokeWidth="5" strokeLinecap="round" opacity=".25" />
        <Heart x={346} y={64} s={1.5} />
        <Heart x={62} y={108} s={1} color={INK} />
      </>
    ),
  },
  // Canlı yayın: halka ışık, telefon ve sohbet balonları.
  "canli-satis-yayini-kontrol-listesi": {
    bg: "#eeeefc",
    body: (
      <>
        <Shadow x={160} w={70} />
        <path d="M160 176v26M128 204h64" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <circle cx="160" cy="100" r="78" fill="none" stroke={PAPER} strokeWidth="22" />
        <circle cx="160" cy="100" r="90" fill="none" stroke={CYAN} strokeWidth="4" />
        <g className={float}>
          <rect x="128" y="44" width="64" height="116" rx="12" fill={INK} />
          <rect x="134" y="52" width="52" height="100" rx="6" fill="#2b2e3f" />
          <rect x="140" y="58" width="30" height="13" rx="4" fill={PINK} />
          <path d="m148 90 26 16-26 16Z" fill={PAPER} />
        </g>
        <g className={float}>
          <rect x="262" y="46" width="100" height="30" rx="15" fill={PAPER} />
          <circle cx="278" cy="61" r="8" fill={PINK} />
          <rect x="292" y="57" width="54" height="8" rx="4" fill="#c9cad3" />
          <rect x="274" y="90" width="84" height="30" rx="15" fill={INK} />
          <rect x="290" y="101" width="50" height="8" rx="4" fill={PAPER} />
          <rect x="262" y="134" width="92" height="30" rx="15" fill={PAPER} />
          <circle cx="278" cy="149" r="8" fill={CYAN} />
          <rect x="292" y="145" width="46" height="8" rx="4" fill="#c9cad3" />
        </g>
        <Heart x={46} y={60} s={1.6} />
        <Heart x={64} y={104} s={1} />
        <Heart x={36} y={146} s={1.3} color={CYAN} />
      </>
    ),
  },
  // Marka: tenteli dükkân, raftaki ürünler ve kargoya hazır koli.
  brand: {
    bg: "#ffe9ee",
    body: (
      <>
        <Shadow x={160} w={110} />
        <Shadow x={315} w={55} />
        <rect x="66" y="64" width="190" height="140" rx="8" fill={PAPER} />
        <path d="M54 40h214l8 34H46Z" fill={PINK} />
        {[46, 92, 138, 184, 230].map((x, i) => (
          <path key={x} d={`M${x} 74h46a23 16 0 0 1-46 0Z`} fill={i % 2 ? PAPER : PINK} />
        ))}
        <path d="M82 144h158M82 188h158" stroke={INK} strokeWidth="5" />
        <rect x="94" y="110" width="26" height="34" rx="6" fill={CYAN} />
        <path d="M134 144v-28l8-10h12l8 10v28Z" fill={INK} />
        <circle cx="198" cy="126" r="18" fill={SAND} />
        <rect x="96" y="160" width="44" height="28" rx="5" fill={SAND_DARK} />
        <rect x="156" y="156" width="22" height="32" rx="8" fill={PINK} />
        <rect x="190" y="166" width="36" height="22" rx="5" fill={CYAN} />
        <g className={float}>
          <Parcel x={265} y={106} />
        </g>
      </>
    ),
  },
  // Creator: halka ışık, telefon, ürün ve beğeniler.
  creator: {
    bg: "#e2fdfc",
    body: (
      <>
        <Shadow x={120} w={56} />
        <Shadow x={262} w={74} />
        <path d="M120 150v54M92 205h56" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <circle cx="120" cy="96" r="58" fill="none" stroke={PAPER} strokeWidth="18" />
        <circle cx="120" cy="96" r="69" fill="none" stroke={PINK} strokeWidth="4" />
        <circle cx="120" cy="96" r="22" fill={INK} />
        <circle cx="120" cy="96" r="10" fill={CYAN} />
        <g className={float}>
          <rect x="222" y="30" width="86" height="168" rx="16" fill={INK} />
          <rect x="229" y="39" width="72" height="150" rx="9" fill={PAPER} />
          <circle cx="265" cy="90" r="22" fill={SAND} />
          <path d="M236 160c2-28 14-42 29-42s27 14 29 42Z" fill={PINK} />
          <rect x="237" y="170" width="56" height="11" rx="5.5" fill={CYAN} />
        </g>
        <Heart x={340} y={72} s={1.7} />
        <Heart x={356} y={118} s={1.1} />
        <Heart x={334} y={158} s={1.3} color={INK} />
      </>
    ),
  },
};

export function Art({ name, className = "" }: { name: string; className?: string }) {
  const scene = scenes[name as ArtName];
  if (!scene) return null;
  return (
    <svg viewBox="0 0 400 224" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={`block w-full ${className}`} style={{ background: scene.bg }}>
      {scene.body}
    </svg>
  );
}

// Soruların yanındaki küçük simgeler, `faq` listesiyle aynı sırada.
const faqIcons = [
  "M12 3 4 6v6c0 5 3.500 8 8 9 4.500-1 8-4 8-9V6ZM9 12l2 2 4-4", // kime ait: kalkan
  "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18Z", // Türkiye'den: dünya
  "M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM3 20c0-4 2.500-6 6-6s6 2 6 6M16 5a3 3 0 0 1 0 6M17 14c2.500.500 4 2.500 4 6", // takipçi: kişiler
  "M12 21v-8M12 13C12 8 8 6 4 6c0 5 3 7 8 7ZM12 11c0-5 3.500-7 8-7 0 5-3 7-8 7Z", // yeni marka: filiz
  "M3 12V4h8l10 10-8 8ZM7.500 8.500h.01", // ücret: etiket
  "M5 19 19 5M7.500 10a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5ZM16.500 19a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z", // komisyon: yüzde
];

export function FaqIcon({ index }: { index: number }) {
  return (
    <span aria-hidden="true" className={`grid size-11 shrink-0 place-items-center rounded-2xl text-ink transition-[rotate,scale] duration-300 group-hover:-rotate-8 group-hover:scale-110 ${index % 2 ? "bg-cyan" : "bg-pink"}`}>
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={faqIcons[index % faqIcons.length]} />
      </svg>
    </span>
  );
}
