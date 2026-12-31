import { motion } from "motion/react";

/** Ayat's handwritten signature, traced as three pen strokes so it can sign itself. */
const strokes = [
  {
    d: "M72 209 L38 201 C15 195 15 178 40 162 C160 90 430 32 610 30 C660 29 672 48 650 78 C625 112 585 140 550 158 C515 165 480 190 462 214 C445 238 439 235 441 205 C444 155 432 130 400 135 C310 150 190 222 180 270 C178 290 205 291 245 291 C310 289 375 262 430 225 C470 197 510 155 548 150 C585 155 572 175 576 200 C590 208 612 180 628 168 C650 158 650 190 664 208 C675 225 700 222 725 218 C780 211 825 202 860 182 C890 162 903 125 903 102 C900 95 885 100 850 132 C800 180 700 300 548 475",
    delay: 0,
    duration: 2.2,
  },
  { d: "M679 117 Q745 128 798 103", delay: 2.25, duration: 0.25 },
  { d: "M662 266 C690 294 715 318 742 337 C757 337 761 325 758 309", delay: 2.6, duration: 0.3 },
];

type Props = { width?: number; speed?: number; delay?: number };

export function Signature({ width = 22, speed = 1, delay = 0 }: Props) {
  return (
    <svg className="signature" viewBox="0 0 923 494" fill="none" aria-hidden="true">
      {strokes.map((s) => (
        <motion.path
          key={s.d}
          d={s.d}
          stroke="currentColor"
          strokeWidth={width}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            pathLength: { delay: delay + s.delay / speed, duration: s.duration / speed, ease: [0.45, 0, 0.3, 1] },
            opacity: { delay: delay + s.delay / speed, duration: 0.01 },
          }}
        />
      ))}
    </svg>
  );
}
