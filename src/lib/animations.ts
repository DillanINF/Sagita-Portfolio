/**
 * A small scroll engine: one passive listener and one animation frame shared by
 * every effect. Each subscriber returns an unsubscribe function for cleanup.
 */
type Task = () => boolean | void; // return true to request another frame

const tasks = new Set<Task>();
let frame = 0;

function run() {
  frame = 0;
  let again = false;
  tasks.forEach((task) => {
    if (task() === true) again = true;
  });
  if (again) schedule();
}

export function schedule() {
  if (!frame) frame = requestAnimationFrame(run);
}

export function onScrollFrame(task: Task): () => void {
  if (tasks.size === 0) {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
  }
  tasks.add(task);
  schedule();
  return () => {
    tasks.delete(task);
    if (tasks.size === 0) {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };
}

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export type ProgressMode =
  /** 0 when a tall section reaches the top, 1 when its sticky child releases. */
  | "pin"
  /** 0 when the element enters from below, 1 when it leaves at the top. */
  | "through";

export function measureProgress(el: HTMLElement, mode: ProgressMode): number {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight;
  if (mode === "pin") return clamp(-rect.top / Math.max(1, rect.height - vh));
  return clamp((vh - rect.top) / (vh + rect.height));
}

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const PINNED = `(min-width: 960px) and (min-height: 620px) and ${MOTION_OK}`;
/** The gallery follows vertical scrolling on phones too. */
export const GALLERY_PINNED = `(min-height: 520px) and ${MOTION_OK}`;
export const FINE_POINTER = `(hover: hover) and (pointer: fine) and ${MOTION_OK}`;
