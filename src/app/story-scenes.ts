// Nokta sahneleri. Her sahne 100×100'lük bir alanda katmanlardan oluşur; katman kendi hareketine sahip olabilir.
export const COLORS = ["#fe2c55", "#14d9d3", "#161823", "#e9b37e"];
const PINK = 0;
const CYAN = 1;
const INK = 2;
const SAND = 3;

export type Move = (t: number) => [number, number];
export type Layer = { color: number; d: string; stroke?: number; move?: Move };
export type Scene = { caption: string; layers: Layer[] };

const circle = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;
const rect = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const round = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}Z`;
const heart = (x: number, y: number, s: number) => `M${x} ${y + 9 * s}C${x - 9 * s} ${y + 3 * s} ${x - 12 * s} ${y - s} ${x - 11 * s} ${y - 5 * s}c${s} ${-6 * s} ${8 * s} ${-7 * s} ${11 * s} ${-2 * s}c${3 * s} ${-5 * s} ${10 * s} ${-4 * s} ${11 * s} ${2 * s}c${s} ${4 * s} ${-2 * s} ${8 * s} ${-11 * s} ${14 * s}Z`;

const bob: Move = (t) => [0, Math.sin(t * 3) * 2.5];
const rise = (delay: number): Move => (t) => [Math.sin(t * 2 + delay) * 2, -((t * 14 + delay) % 26)];
const drive: Move = (t) => [Math.sin(t * 1.6) * 5, Math.sin(t * 14) * 0.5];
const rush: Move = (t) => [-((t * 45) % 16), 0];
const tap: Move = (t) => {
  const press = Math.max(0, Math.sin(t * 3.5));
  return [-press * 5, -press * 5];
};

const truck: Layer[] = [
  { color: PINK, d: round(28, 34, 44, 34, 3), move: drive },
  { color: SAND, d: rect(41, 42, 18, 18), move: drive },
  { color: CYAN, d: "M74 44h11l9 12v12H74Z", move: drive },
  { color: INK, d: circle(40, 72, 7) + circle(82, 72, 7), move: drive },
  { color: INK, d: "M6 42h16M10 54h12M4 66h18", stroke: 3, move: rush },
  { color: INK, d: "M4 84h92", stroke: 3 },
];

export const emblems: Record<"brand" | "creator", Scene> = {
  brand: {
    caption: "Marka",
    layers: [
      { color: PINK, d: "M50 12 88 30 50 48 12 30Z", move: bob },
      { color: INK, d: "M12 36 47 53v38L12 74Z", move: bob },
      { color: SAND, d: "M88 36 53 53v38l35-17Z", move: bob },
    ],
  },
  creator: {
    caption: "Creator",
    layers: [
      { color: INK, d: round(12, 32, 56, 42, 7), move: bob },
      { color: CYAN, d: circle(40, 53, 13), move: bob },
      { color: PINK, d: "M70 45 90 34v38L70 61Z", move: bob },
      { color: PINK, d: circle(24, 22, 9) + circle(48, 20, 11), move: bob },
    ],
  },
};

export const stories: Record<"brand" | "creator", Scene[]> = {
  creator: [
    {
      caption: "Ürünü kameraya göster, videonu çek",
      layers: [
        // İnsan
        { color: SAND, d: circle(22, 30, 11) },
        { color: PINK, d: "M6 92V62c0-11 7-18 16-18s16 7 16 18v30Z" },
        { color: SAND, d: "M33 56 50 58", stroke: 6 },
        // Elindeki ürün
        { color: CYAN, d: round(46, 48, 13, 18, 3), move: bob },
        // Tripodda kamera
        { color: INK, d: round(68, 30, 28, 40, 4) },
        { color: CYAN, d: circle(82, 48, 8) },
        { color: INK, d: "M82 70 72 93M82 70l10 23M82 70v23", stroke: 3.5 },
        { color: PINK, d: circle(90, 20, 4), move: (t) => [0, Math.sin(t * 6) > 0 ? 0 : -60] },
      ],
    },
    {
      caption: "İzleyen dokunur ve satın alır",
      layers: [
        { color: INK, d: round(24, 4, 46, 92, 8), stroke: 5 },
        { color: CYAN, d: "M38 26h18l3 24H35Z" },
        { color: PINK, d: round(33, 68, 28, 14, 7) },
        { color: SAND, d: "M70 86 62 76c-3-5 3-8 6-4l4 4V58c0-6 9-6 9 0v12c9 0 13 4 13 11v13H78Z", move: tap },
        { color: PINK, d: heart(84, 40, 0.8), move: rise(0) },
        { color: PINK, d: heart(12, 56, 0.7), move: rise(9) },
        { color: CYAN, d: heart(88, 66, 0.6), move: rise(17) },
      ],
    },
    { caption: "Sipariş yola çıkar, komisyonun oluşur", layers: [...truck, { color: CYAN, d: circle(80, 18, 11), move: bob }, { color: INK, d: "M80 12v12M75 18h10", stroke: 3, move: bob }] },
  ],
  brand: [
    {
      caption: "Ürününü mağazana ekle",
      layers: [
        { color: PINK, d: "M16 14h68l8 18H8Z" },
        { color: PINK, d: "M8 34h17a8.5 7 0 0 1-17 0ZM42 34h17a8.5 7 0 0 1-17 0ZM75 34h17a8.5 7 0 0 1-17 0Z" },
        { color: INK, d: "M14 44v48M86 44v48M14 68h72M8 92h84", stroke: 4 },
        { color: CYAN, d: round(22, 49, 14, 16, 3) },
        { color: SAND, d: circle(50, 58, 8) },
        { color: PINK, d: round(65, 48, 11, 17, 4) },
        { color: SAND, d: rect(24, 74, 22, 15), move: bob },
        { color: CYAN, d: rect(54, 76, 24, 13) },
      ],
    },
    {
      caption: "Creator ürününü videoda anlatır",
      layers: [
        { color: INK, d: round(30, 4, 46, 92, 8), stroke: 5 },
        { color: SAND, d: circle(53, 32, 9) },
        { color: CYAN, d: "M38 66c1-16 7-22 15-22s14 6 15 22Z" },
        { color: PINK, d: round(40, 74, 26, 11, 5), move: bob },
        { color: PINK, d: heart(88, 62, 1), move: rise(0) },
        { color: CYAN, d: heart(16, 72, 0.8), move: rise(11) },
        { color: PINK, d: heart(12, 38, 0.6), move: rise(20) },
      ],
    },
    { caption: "Siparişi paketle, kargoya ver", layers: [...truck, { color: SAND, d: rect(78, 8, 16, 14), move: (t) => [-((t * 22) % 30), ((t * 22) % 30) * 0.8] }] },
  ],
};
