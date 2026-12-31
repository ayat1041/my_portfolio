import "lenis/dist/lenis.css";
import { ReactLenis } from "lenis/react";
import { MotionConfig, useReducedMotion } from "motion/react";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Process } from "./components/Process";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";

export function App() {
  const reduced = useReducedMotion();
  const page = (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Process />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </MotionConfig>
  );
  return reduced ? page : (
    <ReactLenis root options={{ lerp: 0.11, anchors: true }}>{page}</ReactLenis>
  );
}
