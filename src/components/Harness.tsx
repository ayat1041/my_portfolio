import { motion } from "motion/react";
import { harness } from "../content";

type Kind = (typeof harness.layers)[number]["kind"];

/** One small line drawing per layer; each draws itself as its row arrives. */
const drawings: Record<Kind, string[]> = {
  instructions: ["M14 6 H42 L52 16 V58 H14 Z", "M23 26 H43", "M23 36 H43", "M23 46 H35"],
  skills: ["M32 16 C26 10 16 9 7 11 V52 C16 50 26 51 32 57", "M32 16 C38 10 48 9 57 11 V52 C48 50 38 51 32 57", "M32 16 V57"],
  commands: ["M10 14 L28 32 L10 50", "M34 50 H56"],
  agents: ["M32 8 a9 9 0 1 1 0 18 a9 9 0 1 1 0 -18", "M13 40 a8 8 0 1 1 0 16 a8 8 0 1 1 0 -16", "M51 40 a8 8 0 1 1 0 16 a8 8 0 1 1 0 -16", "M27 25 L17 41", "M37 25 L47 41"],
  hooks: ["M10 8 H54", "M36 8 V42 a11 11 0 0 1 -22 0 V36"],
  checks: ["M32 6 L55 14 V32 C55 46 44 54 32 59 C20 54 9 46 9 32 V14 Z", "M21 32 L29 40 L43 24"],
};

export function Harness() {
  return (
    <div className="harness">
      <h4>{harness.title}</h4>
      <p className="big">{harness.body}</p>
      <ul>
        {harness.layers.map((layer) => (
          <motion.li key={layer.kind} initial="off" whileInView="on" viewport={{ once: true, amount: 0.5 }}>
            <svg viewBox="0 0 64 64" aria-hidden="true">
              {drawings[layer.kind].map((d, i) => (
                <motion.path
                  key={d}
                  d={d}
                  variants={{ off: { pathLength: 0, opacity: 0 }, on: { pathLength: 1, opacity: 1 } }}
                  transition={{ pathLength: { delay: i * 0.18, duration: 0.7 }, opacity: { delay: i * 0.18, duration: 0.01 } }}
                />
              ))}
            </svg>
            <div>
              <h5>{layer.title}</h5>
              <p className="purpose">{layer.purpose}</p>
            </div>
            <p>{layer.use}</p>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
