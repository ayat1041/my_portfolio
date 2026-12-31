import { useSyncExternalStore } from "react";
import { links, nav } from "../content";
import { sound } from "../lib/sound";
import { Signature } from "./Signature";

export function Nav() {
  const on = useSyncExternalStore(sound.subscribe, sound.get);
  return (
    <header className="nav">
      <a className="nav-logo" href="#main" aria-label="Ayat Rahman, back to top">
        <Signature width={36} delay={0.4} />
      </a>
      <nav aria-label="Main">
        {nav.map((n) => (
          <a key={n.href} href={n.href}>{n.label}</a>
        ))}
      </nav>
      <button type="button" className="nav-sound" aria-pressed={on} aria-label="String sounds" title={on ? "Turn sound off" : "Turn sound on"} onClick={sound.toggle}>
        <i /><i /><i /><i />
      </button>
      <a className="nav-resume" href={links.resume} target="_blank" rel="noreferrer">Résumé</a>
    </header>
  );
}
