import { useEffect, useRef, useState } from "react";
import { LuArrowUpRight } from "react-icons/lu";
import { projects, type Project } from "../data/portfolio";
import { useMedia, useScrollProgress } from "../hooks/useScrollAnimation";
import { GALLERY_PINNED } from "../lib/animations";
import ProjectModal from "./ProjectModal";

export default function SelectedWorks() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const pinned = useMedia(GALLERY_PINNED);
  const [distance, setDistance] = useState(0);
  const [selected, setSelected] = useState<Project | null>(null);

  useScrollProgress(section, "pin", pinned);

  // The section grows by exactly the distance the track has to travel.
  useEffect(() => {
    const el = track.current;
    if (!el || !pinned) return setDistance(0);
    const measure = () => setDistance(Math.max(0, el.scrollWidth - document.documentElement.clientWidth));
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned]);

  // Keyboard users: scroll the page so the focused card is in view.
  const reveal = (card: HTMLElement) => {
    if (!pinned || !distance || !section.current || !card.matches(":focus-visible")) return;
    const item = card.parentElement as HTMLElement;
    const offset = Math.min(distance, Math.max(0, item.offsetLeft - 48));
    window.scrollTo({ top: section.current.offsetTop + offset, behavior: "instant" });
  };

  return (
    <section
      ref={section}
      id="works"
      className={`works${pinned ? " is-pinned" : ""}`}
      style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}
      aria-labelledby="works-title"
    >
      <div className="works__view">
        <div className="works__head">
          <h2 id="works-title" className="section-title">Selected works</h2>
          <p>Article writing, research writing, and time at the microphone.</p>
        </div>
        <ul
          ref={track}
          className="works__track"
          style={pinned ? { transform: `translate3d(calc(var(--p, 0) * ${-distance}px), 0, 0)` } : undefined}
        >
          {projects.map((project) => (
            <li key={project.id}>
              <button
                type="button"
                className="card"
                aria-haspopup="dialog"
                onClick={() => setSelected(project)}
                onFocus={(e) => reveal(e.currentTarget)}
              >
                <span className="card__image">
                  <img src={project.thumbnail} alt={project.thumbnailAlt} width={800} height={1000} loading="lazy" />
                </span>
                <span className="card__title">{project.title}<LuArrowUpRight aria-hidden="true" /></span>
                <span className="card__meta">
                  <span>{project.category}</span>
                  {project.year && <span>{project.year}</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="works__progress" aria-hidden="true"><i /></div>
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
