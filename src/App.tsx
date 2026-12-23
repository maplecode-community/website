import { onSettled } from "solid-js";
import "./reset.css";
import "./App.css";
import { Content } from "./Content";
import { Scene } from "./Scene";

export default function App() {
  let hero: HTMLElement | undefined;

  // Pause the scene's animations while the banner is scrolled out of view.
  onSettled(() => {
    if (!hero) return;
    const el = hero;
    new IntersectionObserver(([entry]) => {
      el.classList.toggle("hero--offscreen", !entry.isIntersecting);
    }).observe(el);
  });

  return (
    <>
      <header class="hero" ref={hero}>
        <Scene />
        <a class="scroll-cue" href="#about" aria-label="Scroll down to read more">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path
              d="M6 9l6 6 6-6"
              fill="none"
              stroke="currentColor"
              stroke-width="2.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </a>
      </header>
      <Content />
    </>
  );
}
