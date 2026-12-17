import { useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import type { Language, Localized } from "../portfolio/content";
import "./Showcase.css";

type Screen = Localized & { src: string };

export function ProjectGallery({ screens, language }: {
  screens: Screen[];
  language: Language;
}) {
  const [index, setIndex] = useState(0);
  const screen = screens[index];
  const pt = language === "pt";
  function move(step: number) {
    setIndex((current) => (current + step + screens.length) % screens.length);
  }

  return (
    <figure
      className="project-gallery"
      aria-label={pt ? "Telas do projeto" : "Project screenshots"}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}
    >
      <a href={screen.src} target="_blank" rel="noreferrer"
        aria-label={pt ? "Ampliar em nova aba" : "Open full size in a new tab"}>
        <img key={screen.src} src={screen.src} alt={screen[language]} />
        <Expand size={32} aria-hidden="true" />
      </a>
      <figcaption>
        <button aria-label={pt ? "Tela anterior" : "Previous screenshot"} onClick={() => move(-1)}>
          <ChevronLeft />
        </button>
        <span aria-live="polite" aria-atomic="true">
          <b>{index + 1} / {screens.length}</b> {screen[language]}
        </span>
        <button aria-label={pt ? "Próxima tela" : "Next screenshot"} onClick={() => move(1)}>
          <ChevronRight />
        </button>
      </figcaption>
    </figure>
  );
}
