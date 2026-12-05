import { tools } from "../data/portfolio";

export default function Tools() {
  return (
    <section className="tools" aria-labelledby="tools-title">
      <h2 id="tools-title" className="section-title" data-reveal>Tools I work with</h2>
      <ul>
        {tools.map((tool) => (
          <li key={tool.name} data-reveal>
            <span className="tools__short" aria-hidden="true">{tool.short}</span>
            <span className="tools__name">{tool.name}</span>
            <span className="tools__use">{tool.use}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
