import { expertise } from "../data/portfolio";

export default function Expertise() {
  const skills = Array.from(new Set(expertise.flatMap((e) => e.skills)));
  return (
    <section id="expertise" className="expertise" aria-labelledby="expertise-title">
      <h2 id="expertise-title" className="section-title" data-reveal>Three ways to tell it</h2>
      <ol className="expertise__list">
        {expertise.map((item) => (
          <li key={item.number} className="discipline" data-reveal>
            <span className="discipline__number" aria-hidden="true">{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <ul>{item.skills.map((s) => <li key={s}>{s}</li>)}</ul>
          </li>
        ))}
      </ol>
      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[0, 1].map((copy) => (
            <ul key={copy}>{skills.map((s) => <li key={s}>{s}</li>)}</ul>
          ))}
        </div>
      </div>
    </section>
  );
}
