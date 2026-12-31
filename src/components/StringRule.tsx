import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { pluckSound } from "../lib/sound";

/** A divider line that behaves like a string: brush past it and it rings. */
export function StringRule({ index }: { index: number }) {
  const path = useRef<SVGPathElement>(null);
  const reduced = useReducedMotion();
  const state = useRef({ x: 500, y: 0, v: 0, frame: 0 });

  useEffect(() => {
    const s = state.current;
    return () => cancelAnimationFrame(s.frame);
  }, []);

  const paint = () => {
    const { x, y } = state.current;
    path.current?.setAttribute("d", `M0 30 Q${x} ${30 + y * 2} 1000 30`);
  };
  const ring = () => {
    const s = state.current;
    s.v = (s.v - s.y * 0.55) * 0.94;
    s.y += s.v;
    paint();
    if (Math.abs(s.y) + Math.abs(s.v) > 0.05) s.frame = requestAnimationFrame(ring);
    else {
      s.y = s.v = 0;
      paint();
    }
  };

  return (
    <svg
      className="rule"
      viewBox="0 0 1000 60"
      preserveAspectRatio="none"
      aria-hidden="true"
      onPointerMove={(e) => {
        if (reduced) return;
        const s = state.current;
        const r = e.currentTarget.getBoundingClientRect();
        cancelAnimationFrame(s.frame);
        s.x = ((e.clientX - r.left) / r.width) * 1000;
        s.y = ((e.clientY - r.top) / r.height) * 60 - 30;
        s.v = 0;
        paint();
      }}
      onPointerLeave={() => {
        if (reduced) return;
        pluckSound(index, 0.7);
        ring();
      }}
    >
      <path ref={path} d="M0 30 Q500 30 1000 30" fill="none" stroke="currentColor" strokeWidth={1.2 + index * 0.4} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
