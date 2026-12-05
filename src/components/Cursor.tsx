import { useEffect, useRef } from "react";
import { useMedia } from "../hooks/useScrollAnimation";
import { FINE_POINTER } from "../lib/animations";

/** A trailing ring. The system cursor stays visible. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useMedia(FINE_POINTER);

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    let x = -100, y = -100, cx = x, cy = y, frame = 0;
    const tick = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      frame = Math.abs(x - cx) + Math.abs(y - cy) > 0.2 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.classList.add("is-visible");
      el.classList.toggle("is-over", !!(e.target as Element).closest("a, button, input"));
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const hide = () => el.classList.remove("is-visible");
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  return enabled ? <div ref={ref} className="cursor" aria-hidden="true" /> : null;
}
