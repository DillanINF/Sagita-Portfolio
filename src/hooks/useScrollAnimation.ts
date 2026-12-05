import { useEffect, useState, type RefObject } from "react";
import { FINE_POINTER, measureProgress, onScrollFrame, type ProgressMode } from "../lib/animations";

export function useMedia(query: string): boolean {
  const [matches, setMatches] = useState(false); // false during prerender
  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener("change", update);
    return () => list.removeEventListener("change", update);
  }, [query]);
  return matches;
}

/** Writes eased scroll progress to the CSS variable `--p` on the element. */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, mode: ProgressMode, enabled: boolean) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    let current = measureProgress(el, mode);
    el.style.setProperty("--p", current.toFixed(4));
    const stop = onScrollFrame(() => {
      const target = measureProgress(el, mode);
      current += (target - current) * 0.16;
      const settled = Math.abs(target - current) < 0.0005;
      if (settled) current = target;
      el.style.setProperty("--p", current.toFixed(4));
      return !settled;
    });
    return () => {
      stop();
      el.style.removeProperty("--p");
    };
  }, [ref, mode, enabled]);
}

/** Adds `is-in` to every [data-reveal] element the first time it is seen. */
export function useReveals() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/** Gently pulls [data-magnetic] elements toward a mouse pointer. */
export function useMagnetic() {
  const enabled = useMedia(FINE_POINTER);
  useEffect(() => {
    if (!enabled) return;
    const cleanups = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"), (el) => {
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.18;
        const y = (e.clientY - r.top - r.height / 2) * 0.3;
        el.style.translate = `${x}px ${y}px`;
      };
      const leave = () => (el.style.translate = "");
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
        leave();
      };
    });
    return () => cleanups.forEach((fn) => fn());
  }, [enabled]);
}
