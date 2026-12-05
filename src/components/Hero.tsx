import { useRef, type CSSProperties } from "react";
import { LuArrowDown, LuMapPin } from "react-icons/lu";
import { profile } from "../data/portfolio";
import { useMedia, useScrollProgress } from "../hooks/useScrollAnimation";
import { MOTION_OK } from "../lib/animations";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "through", useMedia(`(min-width: 861px) and ${MOTION_OK}`));
  let word = 0;

  return (
    <section ref={ref} id="home" className="hero" aria-labelledby="hero-title">
      <p className="hero__giant" aria-hidden="true">{profile.name}</p>

      <div className="hero__copy">
        <p className="hero__name">
          <strong>{profile.fullName}</strong>
          <span>{profile.roles.join(", ")}</span>
        </p>
        <h1 id="hero-title" className="hero__title" aria-label={profile.hero.lines.join(" ")}>
          {profile.hero.lines.map((line) => (
            <span className="hero__line" key={line} aria-hidden="true">
              {line.split(" ").map((text) => (
                <span className="mask" key={text}>
                  <span style={{ "--i": word++ } as CSSProperties}>{text}</span>
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p className="hero__support">{profile.hero.support}</p>
        <div className="actions">
          <a className="button" href="#works" data-magnetic>Explore My Work</a>
          <a className="button button--line" href="#contact" data-magnetic>Let&apos;s Collaborate</a>
        </div>
      </div>

      <div className="hero__stage">
        <i className="sheet sheet--navy" aria-hidden="true" />
        <i className="sheet sheet--gold" aria-hidden="true" />
        <i className="sheet sheet--grey" aria-hidden="true" />
        <div className="hero__portrait">
          <img src={profile.portrait} alt={profile.portraitAlt} width={960} height={1200} fetchPriority="high" />
        </div>
      </div>

      <div className="hero__foot">
        <p><LuMapPin aria-hidden="true" /> {profile.location}</p>
        <a href="#about">Scroll to read on <LuArrowDown aria-hidden="true" /></a>
      </div>
    </section>
  );
}
