import * as React from "react";
import { X, MapPin, Maximize2, Calendar, Layers } from "lucide-react";
import type { ProjectItem } from "@/data/studioData";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  React.useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181715]/80 p-4 backdrop-blur-sm md:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-[#F6F2EA] text-[#181715] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#181715] text-[#F6F2EA] transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B85D3E]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="relative aspect-[4/3] w-full overflow-hidden md:col-span-6 md:aspect-auto md:min-h-[480px]">
            <img
              src={project.image}
              alt={`${project.title} in ${project.location}`}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between p-6 md:col-span-6 md:p-10">
            <div>
              <p className="font-sans-ui text-[10px] font-semibold tracking-[0.2em] uppercase text-[#B85D3E]">
                {project.typology}
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 font-serif-display text-3xl font-medium leading-tight tracking-tight md:text-4xl"
              >
                {project.title}
              </h3>
              <p className="mt-4 font-sans-ui text-sm leading-relaxed text-[#181715]/80">
                {project.narrative}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[#181715]/12 py-5">
                <div>
                  <dt className="flex items-center gap-1.5 font-sans-ui text-[10px] font-semibold tracking-[0.15em] uppercase text-[#6F685F]">
                    <MapPin className="h-3.5 w-3.5 text-[#B85D3E]" aria-hidden="true" />
                    Location
                  </dt>
                  <dd className="mt-1 font-sans-ui text-xs font-medium">{project.location}</dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 font-sans-ui text-[10px] font-semibold tracking-[0.15em] uppercase text-[#6F685F]">
                    <Maximize2 className="h-3.5 w-3.5 text-[#B85D3E]" aria-hidden="true" />
                    Built Area
                  </dt>
                  <dd className="mt-1 font-sans-ui text-xs font-medium">{project.area}</dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 font-sans-ui text-[10px] font-semibold tracking-[0.15em] uppercase text-[#6F685F]">
                    <Calendar className="h-3.5 w-3.5 text-[#B85D3E]" aria-hidden="true" />
                    Completion
                  </dt>
                  <dd className="mt-1 font-sans-ui text-xs font-medium">{project.year}</dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 font-sans-ui text-[10px] font-semibold tracking-[0.15em] uppercase text-[#6F685F]">
                    <Layers className="h-3.5 w-3.5 text-[#B85D3E]" aria-hidden="true" />
                    Palette
                  </dt>
                  <dd className="mt-1 font-sans-ui text-xs font-medium">
                    {project.materials.join(" · ")}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full bg-[#181715] px-5 py-2.5 font-sans-ui text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F6F2EA] transition-colors hover:bg-[#B85D3E]"
              >
                Commission Similar Work
              </a>
              <button
                type="button"
                onClick={onClose}
                className="font-sans-ui text-[11px] font-semibold tracking-[0.16em] uppercase text-[#181715]/60 hover:text-[#181715]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
