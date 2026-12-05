import { profile } from "../data/portfolio";

/** A short opening curtain. Pure CSS, so it always clears even if scripts fail. */
export default function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <span>{profile.name}</span>
    </div>
  );
}
