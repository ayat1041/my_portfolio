import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { earlier, projects, type Project } from "../content";

function Panel({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const y = useTransform(scrollYProgress, [0, 1], [140, 0]);
  const rotate = useTransform(scrollYProgress, [0, 1], [5, 0]);
  return (
    <article className={`panel ${project.id}`} ref={ref}>
      <div className="panel-text">
        <h3>{project.name}</h3>
        <p className="big">{project.body}</p>
        <p>{project.role}</p>
        <p>{project.tech}</p>
        <div className="actions">
          {project.links.map((l, i) => (
            <a key={l.href} className={i ? "button ghost" : "button"} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
          ))}
        </div>
      </div>
      <motion.div className="panel-art" style={{ y, rotate }}>
        {project.images.map((img) => (
          <img key={img.src} src={img.src} alt={img.alt} loading="lazy" />
        ))}
      </motion.div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects">
      <h2 className="sr">Projects</h2>
      {projects.map((p) => <Panel key={p.id} project={p} />)}
      <div className="earlier band">
        <h3>Where it started, 2023</h3>
        <ul>
          {earlier.map((e) => (
            <li key={e.name}>
              <a className="thumb" href={e.live} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
                <img src={e.image} alt="" loading="lazy" />
              </a>
              <h4>{e.name}</h4>
              <p>{e.body}</p>
              <p className="pair">
                <a href={e.live} target="_blank" rel="noreferrer" aria-label={`${e.name}, live site`}>Live site</a>
                <a href={e.code} target="_blank" rel="noreferrer" aria-label={`${e.name}, code`}>Code</a>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
