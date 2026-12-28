"use client";

import { useEffect } from "react";

// `data-fx` taşıyan satırlarda imleç konumunu CSS'e yazar; çizim imleci oradan izler.
// Yalnızca fare gibi hassas imleçlerde çalışır.
export function Fx() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    function move(e: PointerEvent) {
      const el = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-fx]") : null;
      if (!el) return;
      const box = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - box.left}px`);
      el.style.setProperty("--my", `${e.clientY - box.top}px`);
    }
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return null;
}
