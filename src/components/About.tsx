import { useRef, type CSSProperties } from "react";
import { profile } from "../data/portfolio";
import { useMedia, useScrollProgress } from "../hooks/useScrollAnimation";
import { PINNED } from "../lib/animations";

export default function About() {
  const story = useRef<HTMLDivElement>(null);
  const pinned = useMedia(PINNED);
  useScrollProgress(story, "pin", pinned);

  const total = profile.intro.join(" ").split(" ").length;
  let index = 0;

  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div ref={story} className={`story${pinned ? " is-pinned" : ""}`}>
        <div className="story__view">
          <h2 id="about-title" className="story__title" data-reveal>
            <span>Behind every word,</span> <span>there&apos;s a story.</span>
          </h2>
          <figure className="story__figure" data-reveal="mask">
            <img src={profile.portraitAbout} alt={profile.portraitAlt} width={960} height={1200} loading="lazy" />
          </figure>
          <div className="story__text" style={{ "--n": total } as CSSProperties}>
            {profile.intro.map((paragraph) => (
              <p key={paragraph}>
                {paragraph.split(" ").map((w, i) => (
                  <span key={i}>
                    <span className="word" style={{ "--i": index++ } as CSSProperties}>{w}</span>{" "}
                  </span>
                ))}
              </p>
            ))}
          </div>
        </div>
      </div>

      <dl className="facts">
        <div data-reveal>
          <dt>In short</dt>
          <dd>{profile.biography}</dd>
        </div>
        <div data-reveal>
          <dt>Communication philosophy</dt>
          <dd>
            {profile.philosophy || (
              <span className="todo">To be written. Add this in your own words in src/data/portfolio.ts.</span>
            )}
          </dd>
        </div>
        <div data-reveal>
          <dt>Languages</dt>
          <dd className="facts__big">{profile.languages.map((l) => <span key={l}>{l}</span>)}</dd>
        </div>
        <div data-reveal>
          <dt>Current position</dt>
          <dd className="facts__big">{profile.position}</dd>
        </div>
      </dl>
    </section>
  );
}
