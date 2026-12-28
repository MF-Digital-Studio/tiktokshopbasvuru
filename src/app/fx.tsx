"use client";

import { useEffect } from "react";

// `data-fx` taşıyan kartlarda imleç konumunu CSS'e yazar; "tilt" ise kartı hafifçe eğer.
// Yalnızca fare gibi hassas imleçlerde çalışır.
export function Fx() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    function move(e: PointerEvent) {
      const el = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-fx]") : null;
      if (!el) return;
      const box = el.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      if (el.dataset.fx === "tilt") {
        el.style.setProperty("--ry", `${(x / box.width - 0.5) * 8}deg`);
        el.style.setProperty("--rx", `${(0.5 - y / box.height) * 8}deg`);
      }
    }
    function out(e: PointerEvent) {
      const el = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-fx]") : null;
      if (!el || (e.relatedTarget instanceof Node && el.contains(e.relatedTarget))) return;
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
    }
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerout", out, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerout", out);
    };
  }, []);
  return null;
}
