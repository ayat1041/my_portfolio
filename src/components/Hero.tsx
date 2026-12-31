import { motion } from "motion/react";
import { links } from "../content";
import { StretchName } from "./StretchName";
import { Strings } from "./Strings";

export function Hero() {
  return (
    <section className="hero">
      <Strings />
      <StretchName lines={["Ayat", "Rahman"]} />
      <motion.div className="hero-foot" initial={{ y: 28, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}>
        <p className="lede">
          Full-stack software engineer in Dhaka. I design systems spec-first and engineer the harness that lets AI agents build them well.
        </p>
        <div className="actions">
          <a className="button" href="#projects">See my work</a>
          <a className="button ghost" href={links.resume} target="_blank" rel="noreferrer">Read my résumé</a>
        </div>
      </motion.div>
    </section>
  );
}
