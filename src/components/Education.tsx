import { certificates, education } from "../data/portfolio";

export default function Education() {
  return (
    <section id="education" className="education" aria-labelledby="education-title">
      <h2 id="education-title" className="section-title" data-reveal>Education</h2>
      <ol>
        {education.map((item) => (
          <li key={item.school} data-reveal>
            <h3>{item.school}</h3>
            <p>{item.level}</p>
            <p>{item.detail}</p>
          </li>
        ))}
      </ol>
      <h2 className="education__sub" data-reveal>Certificate</h2>
      <ul>
        {certificates.map((item) => (
          <li key={item.name} data-reveal>
            <h3>{item.name}</h3>
            <p>{item.issuer}</p>
            <p>{item.date}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
