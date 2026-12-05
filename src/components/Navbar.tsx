import { useEffect, useRef, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import { navigation, profile } from "../data/portfolio";
import { onScrollFrame } from "../lib/animations";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(
    () =>
      onScrollFrame(() => {
        setScrolled(window.scrollY > 40);
        const line = window.innerHeight * 0.4;
        let current = "home";
        for (const { id } of navigation) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= line) current = id;
        }
        const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        setActive(atEnd ? "contact" : current);
      }),
    [],
  );

  useEffect(() => {
    if (!open) return;
    const behind = document.querySelectorAll<HTMLElement>("main, footer");
    document.body.style.overflow = "hidden";
    behind.forEach((el) => (el.inert = true));
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 861px)");
    const widen = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", key);
    wide.addEventListener("change", widen);
    return () => {
      document.body.style.overflow = "";
      behind.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", key);
      wide.removeEventListener("change", widen);
    };
  }, [open]);

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <nav className="nav__bar" aria-label="Main">
        <a className="wordmark" href="#home" onClick={() => setOpen(false)} aria-label={`${profile.fullName}, home`}>
          Sagita<i aria-hidden="true" />
        </a>
        <button
          ref={toggle}
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
        <ul id="nav-links" className="nav__links">
          {navigation.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
