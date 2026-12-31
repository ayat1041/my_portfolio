import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { about, figures } from "../content";

const words = about.split(" ");

function Word({ text, at, progress }: { text: string; at: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [at, at + 0.08], [0.28, 1]);
  return <motion.span style={{ opacity }}>{text} </motion.span>;
}

export function About() {
  const text = useRef<HTMLParagraphElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: text, offset: ["start 0.85", "end 0.6"] });
  const { scrollYProgress: pass } = useScroll({ target: photo, offset: ["start end", "end start"] });
  const y = useTransform(pass, [0, 1], ["0%", "-5%"]);

  return (
    <section className="about band" id="about">
      <h2 className="sr">About</h2>
      <div className="portrait" ref={photo}>
        <motion.img src="/ayat.webp" alt="Ayat Rahman, smiling with arms crossed, in a brown shirt" width="1024" height="1353" style={{ y, scale: 1.06 }} />
      </div>
      <p className="story" ref={text}>
        {words.map((w, i) => (
          <Word key={i} text={w} at={(i / words.length) * 0.92} progress={scrollYProgress} />
        ))}
      </p>
      <dl className="figures">
        {figures.map((f) => (
          <div key={f.value}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
