import { motion } from "motion/react";
import { algonyx, roles } from "../content";
import { Heading } from "./Heading";

type Box = { x: number; y: number; w: number; h: number; lines: string[]; hub?: boolean };
type Layout = { name: string; viewBox: string; wires: string[]; boxes: Box[] };

const layouts: Layout[] = [
  {
    name: "wide",
    viewBox: "0 0 1140 300",
    wires: ["M300 150 H480", "M660 150 C760 150 750 62 850 62", "M660 150 C760 150 750 238 850 238"],
    boxes: [
      { x: 2, y: 100, w: 298, h: 100, lines: ["Express 5 API"] },
      { x: 480, y: 80, w: 180, h: 140, lines: ["Shared", "Zod types"], hub: true },
      { x: 850, y: 12, w: 288, h: 100, lines: ["Next.js 15 app"] },
      { x: 850, y: 188, w: 288, h: 100, lines: ["Next.js 15 app"] },
    ],
  },
  {
    name: "tall",
    viewBox: "0 0 560 620",
    wires: ["M280 112 V230", "M280 380 C280 460 130 420 130 500", "M280 380 C280 460 430 420 430 500"],
    boxes: [
      { x: 130, y: 2, w: 300, h: 110, lines: ["Express 5 API"] },
      { x: 180, y: 230, w: 200, h: 150, lines: ["Shared", "Zod types"], hub: true },
      { x: 2, y: 500, w: 256, h: 110, lines: ["Next.js 15 app"] },
      { x: 302, y: 500, w: 256, h: 110, lines: ["Next.js 15 app"] },
    ],
  },
];

function ContractDiagram({ layout }: { layout: Layout }) {
  return (
    <svg className={`diagram ${layout.name}`} viewBox={layout.viewBox} role="img" aria-label="The Express API and two Next.js apps all import one shared types package">
      {layout.wires.map((d, i) => (
        <g key={d} fill="none" strokeLinecap="round">
          <motion.path d={d} stroke="var(--ink)" strokeWidth="3" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ delay: 0.2 + i * 0.15, duration: 1 }} />
          <path className="pulse" d={d} stroke="var(--denim)" strokeWidth="9" pathLength="100" style={{ animationDelay: `${i * -0.7}s` }} />
        </g>
      ))}
      {layout.boxes.map((b) => (
        <g key={`${b.x}-${b.y}`} className={b.hub ? "hub" : undefined}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={b.hub ? b.h / 2 : 14} />
          {b.lines.map((line, i) => (
            <text key={line} x={b.x + b.w / 2} y={b.y + b.h / 2 + 9 + (i - (b.lines.length - 1) / 2) * 30}>{line}</text>
          ))}
        </g>
      ))}
    </svg>
  );
}

export function Experience() {
  return (
    <section className="experience band" id="experience">
      <Heading>Where I've worked</Heading>
      <article className="algonyx">
        <header className="role">
          <h3>Software Engineer</h3>
          <p>SOFTEKO, Dhaka, full-time</p>
          <p>Dec 2023 – present</p>
        </header>
        <p className="big">
          Core engineer on Algonyx, a platform for professionals, agencies and clients. One API, two apps and their shared packages live in a single monorepo with 1,000+ commits.
        </p>
        {layouts.map((l) => <ContractDiagram key={l.name} layout={l} />)}
        <ul className="duties">
          {algonyx.map((d, i) => (
            <motion.li key={d.title} initial={{ y: 36 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: (i % 3) * 0.07, ease: [0.2, 0.8, 0.2, 1] }}>
              <h4>{d.title}</h4>
              <p>{d.body}</p>
            </motion.li>
          ))}
        </ul>
      </article>
      {roles.map((r) => (
        <article className="role past" key={r.title}>
          <h3>{r.title}</h3>
          <p>{r.place}</p>
          <p>{r.dates}</p>
          <p className="role-body">{r.body}</p>
        </article>
      ))}
    </section>
  );
}
