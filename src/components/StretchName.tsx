import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

const REST = 88;
const REACH = 46;

/** Letters widen near the pointer while their neighbours narrow, so each line keeps its length. */
export function StretchName({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current!;
    if (reduced) return;
    const rows = [...el.querySelectorAll<HTMLElement>(".row")].map((row) => {
      const letters = [...row.children] as HTMLElement[];
      return { row, letters, width: letters.map(() => 50) };
    });
    let x = -1, y = -1, frame = 0, visible = true;
    const start = performance.now();

    const tick = (now: number) => {
      frame = 0;
      const t = (now - start) / 1000;
      for (const { row, letters, width } of rows) {
        const box = row.getBoundingClientRect();
        const cell = box.width / letters.length;
        const near = x < 0 ? 0 : Math.exp(-(((y - box.top - box.height / 2) / (box.height * 1.1)) ** 2));
        const pull = letters.map((_, i) => {
          const d = (x - box.left - (i + 0.5) * cell) / (cell * 1.1);
          return near * Math.exp(-(d * d)) + 0.16 * Math.sin(t * 0.9 - i * 0.8);
        });
        const mean = pull.reduce((a, b) => a + b, 0) / pull.length;
        letters.forEach((letter, i) => {
          const goal = REST + (pull[i]! - mean) * REACH;
          width[i]! += (goal - width[i]!) * 0.1;
          letter.style.fontStretch = `${width[i]!.toFixed(1)}%`;
        });
      }
      wake();
    };
    const wake = () => {
      if (!frame && visible) frame = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      x = e.clientX;
      y = e.clientY;
    };
    const views = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      wake();
    });
    views.observe(el);
    addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      views.disconnect();
      removeEventListener("pointermove", move);
    };
  }, [reduced]);

  return (
    <h1 ref={ref} className="name" aria-label={lines.join(" ")}>
      {lines.map((line) => (
        <span className="row" key={line} aria-hidden="true">
          {[...line].map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </span>
      ))}
    </h1>
  );
}
