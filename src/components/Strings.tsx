import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { pluckSound } from "../lib/sound";

const COUNT = 6;
const NODES = 48;
const STEP = 1 / 720; // physics runs at a fixed rate, whatever the display does
const PULL = 38; // how far a string follows the pointer before it slips off

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

type Str = { u: Float32Array; v: Float32Array; left: number; right: number; held: { x: number; dy: number } | null };

/** Six strings simulated with the wave equation. Drag the pointer across them to pluck. */
export function Strings() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current!;
    const area = canvas.parentElement!;
    const g = canvas.getContext("2d")!;
    const strings: Str[] = Array.from({ length: COUNT }, () => ({
      u: new Float32Array(NODES + 1),
      v: new Float32Array(NODES + 1),
      left: 0,
      right: 0,
      held: null,
    }));
    let w = 0, h = 0, frame = 0, last = 0, debt = 0, visible = true;
    let px = 0, py = -1;
    let calm: number[] = [], bright: number[] = [];

    const baseY = (s: Str, x: number) => s.left + (s.right - s.left) * (x / w);

    /** Bend a string into a triangle with its peak under the pointer. */
    const bend = (s: Str, x: number, dy: number) => {
      const peak = Math.min(NODES - 2, Math.max(2, (x / w) * NODES));
      for (let i = 0; i <= NODES; i++) {
        s.u[i] = dy * (i < peak ? i / peak : (NODES - i) / (NODES - peak));
        s.v[i] = 0;
      }
    };

    const draw = () => {
      g.clearRect(0, 0, w, h);
      strings.forEach((s, n) => {
        let energy = 0;
        for (const y of s.u) energy += Math.abs(y);
        const glow = Math.min(1, energy / NODES / 7);
        g.beginPath();
        g.moveTo(0, s.left);
        for (let i = 1; i <= NODES; i++) {
          const x0 = ((i - 1) / NODES) * w, x1 = (i / NODES) * w;
          const y0 = baseY(s, x0) + s.u[i - 1]!, y1 = baseY(s, x1) + s.u[i]!;
          g.quadraticCurveTo(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2);
        }
        g.lineTo(w, s.right);
        g.strokeStyle = `rgb(${calm.map((c, i) => Math.round(c + (bright[i]! - c) * glow)).join(" ")})`;
        g.lineWidth = 1.2 + n * 0.55;
        g.stroke();
      });
    };

    const tick = (now: number) => {
      frame = 0;
      debt = Math.min(0.05, debt + (last ? (now - last) / 1000 : 0.016));
      last = now;
      while (debt >= STEP) {
        debt -= STEP;
        for (const s of strings) {
          if (s.held) continue;
          for (let i = 1; i < NODES; i++) {
            s.v[i] = (s.v[i]! + 0.8 * (s.u[i - 1]! - 2 * s.u[i]! + s.u[i + 1]!)) * 0.9975;
          }
          for (let i = 1; i < NODES; i++) s.u[i]! += s.v[i]!;
        }
      }
      draw();
      const moving = strings.some((s) => s.held || s.u.some((y) => Math.abs(y) > 0.05) || s.v.some((y) => Math.abs(y) > 0.02));
      if (moving) wake();
      else last = 0;
    };
    const wake = () => {
      if (!frame && visible) frame = requestAnimationFrame(tick);
    };

    const release = (s: Str, n: number) => {
      const strength = Math.abs(s.held!.dy) / PULL;
      s.held = null;
      pluckSound(n, strength);
    };
    const pluck = (n: number, x: number, dy: number) => {
      bend(strings[n]!, x, dy);
      pluckSound(n, Math.abs(dy) / PULL);
      wake();
    };

    const move = (e: PointerEvent) => {
      if (reduced || e.pointerType === "touch") return;
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      strings.forEach((s, n) => {
        const base = baseY(s, x);
        if (!s.held && py >= 0 && (py - baseY(s, px)) * (y - base) < 0) {
          // A fast flick jumps straight over the string: pluck it on the spot.
          if (Math.abs(y - base) > PULL) pluck(n, x, Math.sign(y - base) * PULL * 0.8);
          else s.held = { x, dy: 0 };
        }
        if (s.held) {
          const dy = y - base;
          if (Math.abs(dy) > PULL) release(s, n);
          else {
            s.held = { x, dy };
            bend(s, x, dy);
          }
        }
      });
      px = x;
      py = y;
      wake();
    };
    const leave = () => {
      strings.forEach((s, n) => s.held && release(s, n));
      py = -1;
      wake();
    };
    const down = (e: PointerEvent) => {
      if (reduced || e.pointerType !== "touch") return;
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const gaps = strings.map((s) => Math.abs(baseY(s, x) - y));
      const n = gaps.indexOf(Math.min(...gaps));
      if (gaps[n]! < 50) pluck(n, x, PULL * 0.8);
    };

    const resize = () => {
      const css = getComputedStyle(canvas);
      calm = rgb(css.getPropertyValue("--string").trim());
      bright = rgb(css.getPropertyValue("--accent").trim());
      const dpr = Math.min(2, devicePixelRatio);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Fan the strings from the left edge, stopping above the intro text.
      const foot = area.querySelector<HTMLElement>(".hero-foot");
      const top = h * 0.2;
      const bottom = foot ? foot.offsetTop - 12 : h * 0.75;
      strings.forEach((s, n) => {
        const t = n / (COUNT - 1);
        s.left = top + (bottom - top) * t;
        s.right = h * (0.1 + t * 0.4);
      });
      draw();
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const views = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      if (visible) wake();
      else last = 0;
    });
    views.observe(canvas);
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    area.addEventListener("pointerdown", down);

    // An opening strum, so the strings introduce themselves.
    const strum = reduced ? [] : strings.map((_, n) => setTimeout(() => pluck(n, w * (0.68 + n * 0.03), 26), 900 + n * 85));

    return () => {
      cancelAnimationFrame(frame);
      strum.forEach(clearTimeout);
      sizes.disconnect();
      views.disconnect();
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
      area.removeEventListener("pointerdown", down);
    };
  }, [reduced]);

  return <canvas ref={ref} className="strings" aria-hidden="true" />;
}
