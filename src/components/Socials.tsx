import { contact } from "../data/portfolio";

export default function Socials() {
  return (
    <ul className="socials">
      {contact.socials.map((s) => (
        <li key={s.label}>
          <a href={s.url} target="_blank" rel="noopener noreferrer">{s.label} {s.handle}</a>
        </li>
      ))}
    </ul>
  );
}
