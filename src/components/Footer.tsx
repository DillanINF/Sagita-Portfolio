import { useEffect, useState } from "react";
import { contact, navigation, profile } from "../data/portfolio";
import Socials from "./Socials";

export default function Footer() {
  const [year, setYear] = useState(() => new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="footer">
      <p className="footer__name">{profile.fullName}</p>
      <p>Creative Portfolio</p>
      <nav aria-label="Footer">
        <ul>{navigation.map((n) => <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>)}</ul>
      </nav>
      <div className="footer__row">
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <Socials />
        <p suppressHydrationWarning>© {year} {profile.fullName}</p>
      </div>
    </footer>
  );
}
