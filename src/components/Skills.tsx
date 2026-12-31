import { background, skills } from "../content";
import { Heading } from "./Heading";
import { StringRule } from "./StringRule";

export function Skills() {
  return (
    <section className="skills band" id="skills">
      <Heading>What I work with</Heading>
      <dl>
        {skills.map((s, i) => (
          <div key={s.name}>
            <StringRule index={i} />
            <dt>{s.name}</dt>
            <dd>{s.items}</dd>
          </div>
        ))}
      </dl>
      <div className="background">
        {background.map((b) => (
          <div key={b.title}>
            <h3>{b.title}</h3>
            <ul>{b.lines.map((l) => <li key={l}>{l}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
