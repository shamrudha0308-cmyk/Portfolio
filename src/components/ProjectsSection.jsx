import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES, PROJECTS } from "../data/portfolioData";
import ProjectArt from "./ProjectArt";
import ProjectModal from "./ProjectModal";

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="work" className="border-b border-[#141413] bg-[#FBF8F3] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Header + Category Filters */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#141413]/20 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4D29]">
              01 // SELECTED CASE STUDIES
            </p>
            <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-[#141413] sm:text-5xl">
              Featured <span className="font-serif font-normal italic">Works</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by discipline">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-wider transition-all ${
                    isActive
                      ? "border-[#141413] bg-[#141413] text-[#FBF8F3]"
                      : "border-[#141413]/25 bg-transparent text-[#5C5953] hover:border-[#141413] hover:text-[#141413]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between border border-[#141413] bg-[#FBF8F3] transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0px_#141413]"
            >
              <div>
                {/* Artwork Header */}
                <div className="relative h-56 overflow-hidden border-b border-[#141413] sm:h-64">
                  <ProjectArt
                    motif={project.motif}
                    accent={project.accent}
                    accentInk={project.accentInk}
                  />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="rounded-full border border-[#141413] bg-[#FBF8F3] px-3 py-1 font-mono text-xs font-semibold text-[#141413]">
                      {project.index}
                    </span>
                    <span className="rounded-full border border-[#141413] bg-[#FBF8F3] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#141413]">
                      {project.category}
                    </span>
                  </div>
                  <span className="absolute right-4 top-4 rounded-full bg-[#141413] px-3 py-1 font-mono text-[11px] text-[#FBF8F3]">
                    {project.year}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-extrabold tracking-tight text-[#141413] sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-serif text-xl italic text-[#5C5953]">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#43403B] sm:text-base">
                    {project.summary}
                  </p>

                  {/* Outcome Highlight */}
                  <div className="mt-5 border-l-2 border-[#FF4D29] bg-[#F3EFE6] px-4 py-2.5">
                    <span className="block font-mono text-[10px] uppercase tracking-widest text-[#5C5953]">
                      Key Outcome
                    </span>
                    <span className="text-sm font-semibold text-[#141413]">{project.impact}</span>
                  </div>

                  {/* Tech Stack Chips */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#141413]/20 bg-white/60 px-2.5 py-1 font-mono text-[11px] text-[#141413]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer CTA */}
              <div className="border-t border-[#141413]/15 px-6 py-4 sm:px-8">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex w-full items-center justify-between font-mono text-xs font-semibold uppercase tracking-wider text-[#141413] transition-colors group-hover:text-[#FF4D29]"
                >
                  <span>Read Technical Case Study</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#141413] transition-colors group-hover:border-[#FF4D29] group-hover:bg-[#FF4D29] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Drawer/Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}
