import { useEffect } from "react";
import { X, ArrowUpRight, Code2, CheckCircle2 } from "lucide-react";
import ProjectArt from "./ProjectArt";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border-2 border-[#141413] bg-[#FBF8F3] shadow-[12px_12px_0px_#141413]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Banner */}
        <div className="relative h-52 border-b-2 border-[#141413] sm:h-64">
          <ProjectArt
            motif={project.motif}
            accent={project.accent}
            accentInk={project.accentInk}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#141413] bg-[#FBF8F3] text-[#141413] transition-colors hover:bg-[#FF4D29] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-4 left-6 flex items-center gap-2">
            <span className="rounded-full border border-[#141413] bg-[#D9FF3F] px-3 py-1 font-mono text-xs font-bold text-[#141413]">
              CASE STUDY {project.index}
            </span>
            <span className="rounded-full border border-[#141413] bg-[#FBF8F3] px-3 py-1 font-mono text-xs text-[#141413]">
              {project.year}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-10">
          <h3
            id="modal-project-title"
            className="text-3xl font-extrabold tracking-tight text-[#141413] sm:text-4xl"
          >
            {project.title}
          </h3>
          <p className="mt-1 font-serif text-2xl italic text-[#FF4D29]">{project.subtitle}</p>

          <p className="mt-5 text-base leading-relaxed text-[#43403B]">{project.summary}</p>

          {/* Metrics Row */}
          <div className="mt-8 grid grid-cols-3 divide-x divide-[#141413]/20 border border-[#141413] bg-[#F3EFE6]">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="p-4 text-center">
                <div className="font-serif text-2xl italic text-[#141413] sm:text-3xl">
                  {metric.value}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-[#5C5953]">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          {/* Engineering Highlights */}
          <div className="mt-8">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#5C5953]">
              Engineering Highlights
            </h4>
            <ul className="mt-4 space-y-3">
              {project.highlights.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-[#141413] sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF4D29]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack */}
          <div className="mt-8 border-t border-[#141413]/15 pt-6">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-[#141413] bg-white px-3 py-1 font-mono text-xs font-medium text-[#141413]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-sm font-semibold text-[#FBF8F3] transition-colors hover:bg-[#FF4D29]"
            >
              Visit Live Deployment
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#141413] px-6 py-3 text-sm font-semibold text-[#141413] transition-colors hover:bg-[#D9FF3F]"
            >
              <Code2 className="h-4 w-4" />
              Inspect Source
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
