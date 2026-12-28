"use client";

import { useEffect, useRef } from "react";
import type { FormType } from "@/content/forms";

const PINK = "#fe2c55";
const CYAN = "#14d9d3";
const INK = "#161823";
const COLORS = [PINK, CYAN, INK];

type Shape = "bag" | "box" | "phone" | "heart";
const IDLE: Shape[] = ["bag", "heart", "box", "phone"];

// Şekiller 100×100'lük bir alanda çizilir; noktalar bu çizimlerden örneklenir.
function paint(c: CanvasRenderingContext2D, shape: Shape) {
  const fill = (color: string, d: string) => {
    c.fillStyle = color;
    c.fill(new Path2D(d));
  };
  if (shape === "bag") {
    c.strokeStyle = INK;
    c.lineWidth = 6;
    c.stroke(new Path2D("M36 36V26a14 14 0 0 1 28 0v10"));
    fill(PINK, "M20 34h60l6 58a5 5 0 0 1-5 6H19a5 5 0 0 1-5-6Z");
    fill(CYAN, "M42 52 68 66 42 80Z");
  } else if (shape === "box") {
    fill(PINK, "M50 6 92 27 50 48 8 27Z");
    fill(INK, "M8 32 47 52v44L8 76Z");
    fill(CYAN, "M92 32 53 52v44l39-20Z");
    fill(CYAN, "M26 18 35 13 77 34 68 39Z");
  } else if (shape === "phone") {
    fill(INK, "M32 2h36a9 9 0 0 1 9 9v78a9 9 0 0 1-9 9H32a9 9 0 0 1-9-9V11a9 9 0 0 1 9-9Z");
    c.clearRect(29, 12, 42, 74);
    fill(CYAN, "M29 12h42v74H29Z");
    fill(PINK, "M40 33 66 49 40 65Z");
  } else {
    fill(PINK, "M50 92C10 64 4 45 8 30 13 10 39 6 50 27 61 6 87 10 92 30c4 15-2 34-42 62Z");
    fill(CYAN, "M22 28c3-7 10-10 16-7-8 2-13 8-14 17-3-2-4-6-2-10Z");
  }
}

/** Bir şeklin nokta hedefleri: [x, y, renk] (0–1 aralığında). */
function sample(shape: Shape, step: number) {
  const size = 200;
  const off = document.createElement("canvas");
  off.width = off.height = size;
  const c = off.getContext("2d", { willReadFrequently: true })!;
  c.scale(size / 100, size / 100);
  paint(c, shape);
  const data = c.getImageData(0, 0, size, size).data;
  const points: [number, number, number][] = [];
  for (let y = step / 2; y < size; y += step) {
    for (let x = step / 2; x < size; x += step) {
      const i = (Math.floor(y) * size + Math.floor(x)) * 4;
      if (data[i + 3] < 200) continue;
      const [r, g] = [data[i], data[i + 1]];
      points.push([x / size, y / size, r > 150 ? 0 : g > 150 ? 1 : 2]);
    }
  }
  // Karıştır: şekil değişirken noktalar birbirinin içinden geçsin.
  for (let i = points.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [points[i], points[j]] = [points[j], points[i]];
  }
  return points;
}

/**
 * Noktalardan oluşan canlı şekil. İmleçten kaçar, tıklayınca dağılır.
 * `focus` verilirse o tarafın şekline, yoksa sırayla şekiller arasında dönüşür.
 */
export function Particles({ focus }: { focus: FormType | null }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const focusRef = useRef(focus);

  useEffect(() => {
    focusRef.current = focus;
  }, [focus]);

  useEffect(() => {
    const canvas = ref.current;
    const c = canvas?.getContext("2d");
    if (!canvas || !c) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = window.innerWidth < 768 ? 4.6 : 3.3;
    const shapes = Object.fromEntries(IDLE.map((s) => [s, sample(s, step)])) as Record<Shape, [number, number, number][]>;
    const count = Math.max(...IDLE.map((s) => shapes[s].length));
    const dots = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: 0,
      vy: 0,
      color: 0,
      k: 0.022 + Math.random() * 0.03,
    }));

    let w = 0;
    let h = 0;
    let current: Shape | null = null;
    let idle = 0;
    let since = 0;
    let frame = 0;
    let visible = true;
    let last = 0;
    const mouse = { x: -999, y: -999 };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas!.clientWidth;
      h = canvas!.clientHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      c!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(now: number) {
      if (!since) since = now;
      const steps = last ? Math.min(8, Math.max(1, Math.round((now - last) / 16.7))) : 1;
      last = now;
      if (now - since > 4200) {
        idle = (idle + 1) % IDLE.length;
        since = now;
      }
      const wanted: Shape = focusRef.current === "brand" ? "box" : focusRef.current === "creator" ? "phone" : IDLE[idle];
      if (wanted !== current) {
        // Dönüşürken merkez çevresinde hafif bir girdap.
        if (current && !still) {
          for (const d of dots) {
            d.vx += -(d.y - h / 2) * 0.02 + (Math.random() - 0.5) * 2;
            d.vy += (d.x - w / 2) * 0.02 + (Math.random() - 0.5) * 2;
          }
        }
        current = wanted;
      }

      const points = shapes[current];
      const size = Math.min(w, h) * 0.94;
      const ox = (w - size) / 2;
      const oy = (h - size) / 2;
      const r = Math.max(2, (size / 200) * step * 0.82);
      c!.clearRect(0, 0, w, h);
      const paths = COLORS.map(() => new Path2D());

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        // Fazla noktalar aynı hedefleri paylaşır.
        const [px, py, color] = points[i % points.length];
        const tx = ox + px * size;
        const ty = oy + py * size;
        d.color = color;
        if (still) {
          d.x = tx;
          d.y = ty;
        } else for (let n = 0; n < steps; n++) {
          d.vx += (tx - d.x) * d.k;
          d.vy += (ty - d.y) * d.k;
          const dx = d.x - mouse.x;
          const dy = d.y - mouse.y;
          const dist = dx * dx + dy * dy;
          if (dist < 8100 && dist > 0.1) {
            const force = ((8100 - dist) / 8100) * 5;
            const len = Math.sqrt(dist);
            d.vx += (dx / len) * force;
            d.vy += (dy / len) * force;
          }
          d.vx *= 0.8;
          d.vy *= 0.8;
          d.x += d.vx;
          d.y += d.vy;
        }
        // Hızlanan nokta büyür; hareket daha canlı görünür.
        const radius = (r / 2) * Math.min(1.8, 1 + (Math.abs(d.vx) + Math.abs(d.vy)) * 0.06);
        const path = paths[d.color];
        path.moveTo(d.x + radius, d.y);
        path.arc(d.x, d.y, radius, 0, Math.PI * 2);
      }
      paths.forEach((path, i) => {
        c!.fillStyle = COLORS[i];
        c!.fill(path);
      });
      frame = visible && !still ? requestAnimationFrame(draw) : 0;
    }

    function start() {
      if (!frame && visible) frame = requestAnimationFrame(draw);
    }
    function move(e: PointerEvent) {
      const box = canvas!.getBoundingClientRect();
      mouse.x = e.clientX - box.left;
      mouse.y = e.clientY - box.top;
    }
    function leave() {
      mouse.x = mouse.y = -999;
    }
    function burst(e: PointerEvent) {
      move(e);
      for (const d of dots) {
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const len = Math.hypot(dx, dy) || 1;
        const force = Math.max(0, 1 - len / 420) * 42;
        d.vx += (dx / len) * force;
        d.vy += (dy / len) * force;
      }
    }
    function onResize() {
      resize();
      start();
    }

    resize();
    for (const d of dots) {
      d.x *= w;
      d.y *= h;
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    observer.observe(canvas);
    canvas.addEventListener("pointermove", move, { passive: true });
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointerup", leave);
    canvas.addEventListener("pointerdown", burst);
    window.addEventListener("resize", onResize);
    start();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointerup", leave);
      canvas.removeEventListener("pointerdown", burst);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 size-full cursor-crosshair touch-pan-y" />;
}
