"use client";

import { useEffect, useRef, useState } from "react";
import type { FormType } from "@/content/forms";
import { COLORS, emblems, stories, type Scene } from "./story-scenes";

const SIDES: FormType[] = ["brand", "creator"];
const GRID = 200;
const SCENE_MS = 3400;

type Point = { x: number; y: number; layer: number };

/** Sahnenin her katmanını ızgaradan örnekler; sonraki katman aynı hücreyi devralır. */
function sample(scene: Scene, step: number) {
  const off = document.createElement("canvas");
  off.width = off.height = GRID;
  const c = off.getContext("2d", { willReadFrequently: true })!;
  const cells = new Map<string, Point>();
  scene.layers.forEach((layer, index) => {
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, GRID, GRID);
    c.scale(GRID / 100, GRID / 100);
    const path = new Path2D(layer.d);
    if (layer.stroke) {
      c.lineWidth = layer.stroke;
      c.lineCap = "round";
      c.stroke(path);
    } else c.fill(path);
    const data = c.getImageData(0, 0, GRID, GRID).data;
    for (let y = step / 2; y < GRID; y += step) {
      for (let x = step / 2; x < GRID; x += step) {
        if (data[(Math.floor(y) * GRID + Math.floor(x)) * 4 + 3] < 128) continue;
        cells.set(`${x},${y}`, { x: (x / GRID) * 100, y: (y / GRID) * 100, layer: index });
      }
    }
  });
  const points = [...cells.values()];
  // Karıştır: sahne değişirken noktalar birbirinin içinden geçsin.
  for (let i = points.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [points[i], points[j]] = [points[j], points[i]];
  }
  return { scene, points };
}

/**
 * İkiye bölünmüş nokta sahnesi: solda marka, sağda creator. Yaklaşılan taraf büyür
 * ve hikâyesini sahne sahne oynatır. Dar ekranda tek taraf görünür.
 */
export function Particles({ focus, mobileSide }: { focus: FormType | null; mobileSide: FormType }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const focusRef = useRef(focus);
  const mobileRef = useRef(mobileSide);
  // Mobilde adım çubuğu ve kaydırma, çizim döngüsündeki sahneyi seçer.
  const jumpRef = useRef<(step: number) => void>(() => {});
  const [label, setLabel] = useState<{ side: FormType | null; step: number }>({ side: null, step: 0 });
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    focusRef.current = focus;
    mobileRef.current = mobileSide;
  }, [focus, mobileSide]);

  useEffect(() => {
    const canvas = ref.current;
    const c = canvas?.getContext("2d");
    if (!canvas || !c) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 639px)");
    const step = small.matches ? 5 : 3.9;
    const sets = Object.fromEntries(
      SIDES.map((side) => [side, { emblem: sample(emblems[side], step), story: stories[side].map((s) => sample(s, step)) }]),
    ) as Record<FormType, { emblem: ReturnType<typeof sample>; story: ReturnType<typeof sample>[] }>;

    const groups = SIDES.map((side) => {
      const all = [sets[side].emblem, ...sets[side].story];
      const count = Math.max(...all.map((s) => s.points.length));
      const dots = Array.from({ length: count }, () => ({ x: Math.random(), y: Math.random(), vx: 0, vy: 0, k: 0.06 + Math.random() * 0.07 }));
      return { side, dots, shown: null as ReturnType<typeof sample> | null, alpha: 1 };
    });

    let w = 0;
    let h = 0;
    let split = 0.5;
    let near: FormType | null = null;
    let active: FormType | null = null;
    let since = 0;
    let last = 0;
    let frame = 0;
    let visible = true;
    let lastLabel = "";
    const mouse = { x: -999, y: -999 };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas!.clientWidth;
      h = canvas!.clientHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      c!.setTransform(dpr, 0, 0, dpr, 0, 0);
      setNarrow(small.matches);
    }

    function draw(now: number) {
      const steps = last ? Math.min(40, Math.max(1, Math.round((now - last) / 16.7))) : 1;
      last = now;
      const single = small.matches;
      // Dar ekranda taraf yalnızca üstteki sekmeden seçilir.
      const next = single ? mobileRef.current : (focusRef.current ?? near);
      if (next !== active) {
        active = next;
        since = now;
      }
      const index = Math.floor((now - since) / SCENE_MS) % 3;
      const key = `${active}-${index}`;
      if (key !== lastLabel) {
        lastLabel = key;
        setLabel({ side: active, step: index });
      }

      const goal = active === "brand" ? 0.62 : active === "creator" ? 0.38 : 0.5;
      split += (goal - split) * (still ? 1 : 1 - Math.pow(0.9, steps));
      c!.clearRect(0, 0, w, h);
      if (!single) {
        c!.fillStyle = "#e4e4ea";
        c!.fillRect(w * split, h * 0.1, 2, h * 0.8);
      }

      groups.forEach((group, side) => {
        const isActive = active === group.side;
        if (single && !isActive) return;
        const target = isActive ? sets[group.side].story[index] : sets[group.side].emblem;
        if (target !== group.shown) {
          if (group.shown && !still) {
            for (const d of group.dots) {
              d.vx += (Math.random() - 0.5) * 16;
              d.vy += (Math.random() - 0.5) * 16;
            }
          }
          group.shown = target;
        }
        group.alpha += ((active && !isActive ? 0.28 : 1) - group.alpha) * 0.12;

        const left = single || side === 0 ? 0 : w * split;
        const width = single ? w : side === 0 ? w * split : w * (1 - split);
        // Alttaki yazı için yer bırak.
        const size = Math.min(width * 0.86, h - (single ? 64 : 56), 460);
        const ox = left + (width - size) / 2;
        const oy = (h - (single ? 56 : 44) - size) / 2;
        const radius = Math.max(1.3, (size / GRID) * step * 0.47);
        const offsets = target.scene.layers.map((l) => (l.move && !still ? l.move(now / 1000) : [0, 0]));
        const paths = COLORS.map(() => new Path2D());

        for (let i = 0; i < group.dots.length; i++) {
          const d = group.dots[i];
          // Fazla noktalar aynı hedefleri paylaşır.
          const p = target.points[i % target.points.length];
          const tx = ox + ((p.x + offsets[p.layer][0]) / 100) * size;
          const ty = oy + ((p.y + offsets[p.layer][1]) / 100) * size;
          if (still) {
            d.x = tx;
            d.y = ty;
          } else {
            for (let n = 0; n < steps; n++) {
              d.vx += (tx - d.x) * d.k;
              d.vy += (ty - d.y) * d.k;
              const dx = d.x - mouse.x;
              const dy = d.y - mouse.y;
              const dist = dx * dx + dy * dy;
              if (dist < 1600 && dist > 0.1) {
                const len = Math.sqrt(dist);
                const force = (1 - len / 40) * 3;
                d.vx += (dx / len) * force;
                d.vy += (dy / len) * force;
              }
              d.vx *= 0.68;
              d.vy *= 0.68;
              d.x += d.vx;
              d.y += d.vy;
            }
          }
          const path = paths[target.scene.layers[p.layer].color];
          path.moveTo(d.x + radius, d.y);
          path.arc(d.x, d.y, radius, 0, Math.PI * 2);
        }
        c!.globalAlpha = group.alpha;
        paths.forEach((path, color) => {
          c!.fillStyle = COLORS[color];
          c!.fill(path);
        });
        c!.globalAlpha = 1;
      });
      frame = visible && !still ? requestAnimationFrame(draw) : 0;
    }

    function start() {
      if (!frame && visible) frame = requestAnimationFrame(draw);
    }
    jumpRef.current = (to) => {
      since = performance.now() - ((to + 3) % 3) * SCENE_MS;
      lastLabel = "";
      start();
    };
    let swipeFrom: number | null = null;
    function release(e: PointerEvent) {
      if (swipeFrom === null) return;
      const moved = e.clientX - swipeFrom;
      swipeFrom = null;
      if (!small.matches || Math.abs(moved) < 40) return;
      const current = Math.floor((performance.now() - since) / SCENE_MS) % 3;
      jumpRef.current(current + (moved < 0 ? 1 : -1));
    }
    function move(e: PointerEvent) {
      const box = canvas!.getBoundingClientRect();
      mouse.x = e.clientX - box.left;
      mouse.y = e.clientY - box.top;
      // Ortada dar bir tarafsız şerit var.
      const x = mouse.x / box.width;
      near = x < 0.46 ? "brand" : x > 0.54 ? "creator" : near;
      start();
    }
    function leave(e: PointerEvent) {
      mouse.x = mouse.y = -999;
      // Dokunmatikte seçim parmak kalkınca da sürsün.
      if (e.pointerType === "mouse") near = null;
      start();
    }
    function burst(e: PointerEvent) {
      swipeFrom = e.clientX;
      move(e);
      for (const { dots } of groups) {
        for (const d of dots) {
          const dx = d.x - mouse.x;
          const dy = d.y - mouse.y;
          const len = Math.hypot(dx, dy) || 1;
          const force = Math.max(0, 1 - len / 260) * 30;
          d.vx += (dx / len) * force;
          d.vy += (dy / len) * force;
        }
      }
    }
    function onResize() {
      resize();
      start();
    }

    resize();
    for (const { dots } of groups) {
      for (const d of dots) {
        d.x *= w;
        d.y *= h;
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    observer.observe(canvas);
    canvas.addEventListener("pointermove", move, { passive: true });
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointerdown", burst);
    canvas.addEventListener("pointerup", release);
    window.addEventListener("resize", onResize);
    start();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointerdown", burst);
      canvas.removeEventListener("pointerup", release);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const caption = (side: FormType) => {
    if (label.side !== side) return <span className="text-grey">{emblems[side].caption}</span>;
    return (
      <>
        <span className={`mr-2 rounded-full px-2 py-0.5 text-xs ${side === "brand" ? "bg-pink" : "bg-cyan"}`}>{label.step + 1}/3</span>
        {stories[side][label.step].caption}
      </>
    );
  };

  return (
    <>
      <canvas ref={ref} aria-hidden="true" className="absolute inset-0 size-full cursor-crosshair touch-pan-y" />
      {narrow ? (
        // Mobil: adım çubuğu dokunulabilir, altında o adımın yazısı.
        <div className="absolute inset-x-0 bottom-0 px-5">
          <div className="mx-auto flex max-w-xs gap-1.5">
            {[0, 1, 2].map((i) => (
              <button key={i} type="button" aria-label={`${i + 1}. adım`} aria-current={label.step === i} onClick={() => jumpRef.current(i)} className="flex-1 cursor-pointer py-2">
                <span className={`block h-1.5 rounded-full ${i <= label.step ? (mobileSide === "brand" ? "bg-pink" : "bg-cyan") : "bg-line"}`} />
              </button>
            ))}
          </div>
          <p aria-live="polite" className="min-h-6 text-sm font-extrabold">
            {stories[mobileSide][label.step].caption}
          </p>
        </div>
      ) : (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-2 flex items-end text-base font-extrabold">
          {SIDES.map((side) => (
            <p key={side} className="flex-1 px-3 text-center">
              {caption(side)}
            </p>
          ))}
        </div>
      )}
    </>
  );
}
