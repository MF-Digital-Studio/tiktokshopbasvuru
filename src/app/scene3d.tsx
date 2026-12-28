"use client";

import { useEffect, useRef } from "react";
import type { FormType } from "@/content/forms";
import { SHADER } from "./scene-shader";

/**
 * Ana ekrandaki 3D sahne. Kütüphane yok: tek bir WebGL gölgelendiricisi.
 * `focus` seçilen tarafı öne getirir (marka: koli, creator: telefon).
 */
export function Scene3D({ focus }: { focus: FormType | null }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const target = useRef(0);
  const redraw = useRef<() => void>(() => {});

  useEffect(() => {
    target.current = focus === "brand" ? -1 : focus === "creator" ? 1 : 0;
    redraw.current();
  }, [focus]);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { premultipliedAlpha: true, antialias: false });
    if (!canvas || !gl) return;

    function compile(type: number, src: string) {
      const s = gl!.createShader(type)!;
      gl!.shaderSource(s, src);
      gl!.compileShader(s);
      if (!gl!.getShaderParameter(s, gl!.COMPILE_STATUS)) console.error(gl!.getShaderInfoLog(s));
      return s;
    }
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, SHADER));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "uRes");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uFocus = gl.getUniformLocation(program, "uFocus");
    const uMouse = gl.getUniformLocation(program, "uMouse");

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Yavaş cihazda çözünürlük kendiliğinden düşer.
    let scale = Math.min(Math.max(window.devicePixelRatio || 1, 1.5), window.innerWidth < 768 ? 1.5 : 2);
    let value = target.current;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let frame = 0;
    let visible = true;
    let last = performance.now();
    let slow = 0;

    function draw(now: number) {
      const w = Math.round(canvas!.clientWidth * scale);
      const h = Math.round(canvas!.clientHeight * scale);
      if (canvas!.width !== w || canvas!.height !== h) {
        canvas!.width = w;
        canvas!.height = h;
        gl!.viewport(0, 0, w, h);
      }
      value += (target.current - value) * (still ? 1 : 0.07);
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      gl!.uniform2f(uRes, w, h);
      gl!.uniform1f(uTime, still ? 2 : now / 1000);
      gl!.uniform1f(uFocus, value);
      gl!.uniform2f(uMouse, mouse.x, mouse.y);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    }

    function loop(now: number) {
      slow = now - last > 34 ? slow + 1 : Math.max(0, slow - 1);
      last = now;
      if (slow > 20 && scale > 0.8) {
        scale = Math.max(0.8, scale * 0.85);
        slow = 0;
      }
      draw(now);
      frame = visible ? requestAnimationFrame(loop) : 0;
    }

    function start() {
      if (still) requestAnimationFrame(draw);
      else if (!frame && visible) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    }
    redraw.current = start;

    function move(e: PointerEvent) {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    observer.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("resize", start);
    start();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("resize", start);
      redraw.current = () => {};
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 size-full" />;
}
