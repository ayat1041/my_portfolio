import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { steps, type Step } from "../content";
import { Heading } from "./Heading";

function Artifact({ step, last }: { step: Step; last: boolean }) {
  return (
    <figure className="artifact">
      <figcaption>{step.file}</figcaption>
      <pre tabIndex={0} aria-label={step.file}>
        {step.code.split(/(AC-2)/).map((part, i) => (part === "AC-2" ? <mark key={i}>{part}</mark> : part))}
      </pre>
      {last && <p className="passed">1 passed</p>}
    </figure>
  );
}

export function Process() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 0.5", "end 0.5"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  const step = steps[active]!;

  return (
    <section className="process band" id="process">
      <Heading>One requirement, start to finish</Heading>
      <p className="intro">
        This is how I work: spec first, and nothing gets lost on the way. The feature and files here are made up, the steps are not.
      </p>
      <div className="process-grid">
        <ol ref={list}>
          <motion.li className="thread" style={{ scaleY }} aria-hidden="true" />
          {steps.map((s, i) => (
            <motion.li key={s.title} className={i === active ? "step on" : "step"} onViewportEnter={() => setActive(i)} viewport={{ margin: "-50% 0px -50% 0px" }}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <Artifact step={s} last={i === steps.length - 1} />
            </motion.li>
          ))}
        </ol>
        <div className="stage" aria-hidden="true" inert>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={active}
              initial={{ y: 90, rotate: 3, opacity: 0 }}
              animate={{ y: 0, rotate: 0, opacity: 1 }}
              exit={{ y: -70, rotate: -3, opacity: 0 }}
              transition={{ type: "spring", stiffness: 210, damping: 26 }}
            >
              <Artifact step={step} last={active === steps.length - 1} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
