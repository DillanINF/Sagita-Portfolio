import { useEffect, useRef, useState } from "react";
import { LuExternalLink, LuX } from "react-icons/lu";
import type { Project } from "../data/portfolio";

/** Native <dialog>: focus is trapped, Escape closes, and focus returns to the card. */
export default function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const timer = useRef(0);
  const [closing, setClosing] = useState(false);
  const [mediaFailed, setMediaFailed] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !project) return;
    setClosing(false);
    setMediaFailed(false);
    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(timer.current);
      document.body.style.overflow = "";
    };
  }, [project]);

  const close = () => {
    setClosing(true);
    timer.current = window.setTimeout(() => {
      ref.current?.close();
      onClose();
    }, 260);
  };

  const media = project?.media?.src ? project.media : null;

  return (
    <dialog
      ref={ref}
      className={`modal${closing ? " is-closing" : ""}`}
      aria-labelledby="modal-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClose={() => project && onClose()}
      onClick={(e) => e.target === ref.current && close()}
    >
      {project && (
        <div className={`modal__body${project.body.length ? " is-reading" : ""}`}>
          <img src={project.thumbnail} alt={project.thumbnailAlt} width={800} height={1000} />
          <div className="modal__info">
            <button type="button" className="icon-button modal__close" onClick={close} autoFocus>
              <LuX aria-hidden="true" />
              <span className="sr-only">Close project details</span>
            </button>
            <h3 id="modal-title">{project.title}</h3>
            <dl>
              <div><dt>Category</dt><dd>{project.category}</dd></div>
              {project.year && <div><dt>Year</dt><dd>{project.year}</dd></div>}
            </dl>
            <p>{project.description}</p>
            {media && !mediaFailed && (media.type === "audio" ? (
              <audio controls preload="metadata" src={media.src} onError={() => setMediaFailed(true)} />
            ) : (
              <video controls playsInline preload="metadata" src={media.src} onError={() => setMediaFailed(true)} />
            ))}
            {mediaFailed && <p className="todo">The sample file could not be loaded. Check its path.</p>}
            {project.body.length > 0 && (
              <div className="reading">
                {project.body.map((text, i) =>
                  text.startsWith("## ") ? <h4 key={i}>{text.slice(3)}</h4> : <p key={i}>{text}</p>,
                )}
              </div>
            )}
            {project.link && (
              <a className="button" href={project.link} target="_blank" rel="noopener noreferrer">
                Open the project <LuExternalLink aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
