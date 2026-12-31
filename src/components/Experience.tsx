import { motion } from "motion/react";
import { algonyx, roles } from "../content";
import { Harness } from "./Harness";
import { Heading } from "./Heading";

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
        <Harness />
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
