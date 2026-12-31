import { motion } from "motion/react";
import { harness } from "../content";

type Kind = (typeof harness.parts)[number]["kind"];

const nodes = [[20, 62], [68, 20], [84, 92], [138, 54], [186, 16], [204, 88], [258, 46], [300, 84]] as const;
const edges = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6], [6, 7], [1, 4], [5, 7]] as const;

const pop = (i: number, step: number) => ({
  variants: { off: { scale: 0 }, on: { scale: 1 } },
  transition: { delay: i * step, type: "spring", stiffness: 380, damping: 20 } as const,
});
const drawn = (delay: number) => ({
  variants: { off: { pathLength: 0 }, on: { pathLength: 1 } },
  transition: { delay, duration: 0.7 },
});

/** Each picture shows its real quantity: 7 agents, 35 commands. */
function Picture({ kind, count }: { kind: Kind; count: number }) {
  const items = Array.from({ length: count }, (_, i) => i);
  return (
    <svg viewBox="0 0 320 110" aria-hidden="true" className={kind}>
      {kind === "agents" && items.map((i) => (
        <motion.circle key={i} cx={22 + i * 46} cy="55" r="18" style={{ animationDelay: `${i * 0.35}s` }} {...pop(i, 0.08)} />
      ))}
      {kind === "commands" && items.map((i) => (
        <motion.rect key={i} x={4 + (i % 12) * 26.5} y={10 + Math.floor(i / 12) * 32} width="19" height="24" rx="5" style={{ animationDelay: `${i * 0.09}s` }} {...pop(i, 0.02)} />
      ))}
      {kind === "hooks" && (
        <>
          <motion.path d="M4 24 H316" {...drawn(0)} />
          {items.map((i) => (
            <motion.path key={i} d={`M${34 + i * 62} 24 V66 a13 13 0 0 0 26 0 v-8`} style={{ animationDelay: `${i * 0.35}s` }} {...drawn(0.3 + i * 0.1)} />
          ))}
        </>
      )}
      {kind === "graph" && (
        <>
          {edges.map(([a, b], i) => (
            <motion.path key={i} d={`M${nodes[a][0]} ${nodes[a][1]} L${nodes[b][0]} ${nodes[b][1]}`} {...drawn(i * 0.06)} />
          ))}
          {nodes.map(([x, y], i) => (
            <motion.circle key={i} cx={x} cy={y} r="9" style={{ animationDelay: `${i * 0.3}s` }} {...pop(i, 0.09)} />
          ))}
        </>
      )}
    </svg>
  );
}

export function Harness() {
  return (
    <div className="harness">
      <h4>{harness.title}</h4>
      <p className="big">{harness.body}</p>
      <ul>
        {harness.parts.map((p) => (
          <motion.li key={p.kind} initial="off" whileInView="on" viewport={{ once: true, amount: 0.4 }}>
            <Picture kind={p.kind} count={p.count} />
            <h5>{p.title}</h5>
            <p>{p.body}</p>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
