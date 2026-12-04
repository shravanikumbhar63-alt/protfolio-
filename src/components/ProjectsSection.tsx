import { ArrowUpRight, CheckCircle2, Code2, ExternalLink, FolderGit2, Layers, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

type FilterValue = 'all' | ProjectItem['filterKey'];

const FILTERS: Array<{ label: string; value: FilterValue }> = [
  { label: 'All Projects', value: 'all' },
  { label: 'AI & Full-Stack', value: 'ai-fullstack' },
  { label: 'EdTech', value: 'edtech' },
  { label: 'E-commerce', value: 'ecommerce' },
  { label: 'Web Platform', value: 'platform' },
];

function ProjectImage({ project }: { project: ProjectItem }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#0C152B] to-slate-950 p-6 text-center">
        <Layers className="h-8 w-8 text-emerald-400" />
        <p className="mt-3 font-display text-lg font-semibold text-white">{project.title}</p>
        <p className="mt-1 text-xs text-slate-400">{project.category}</p>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={`${project.title} — ${project.category} preview`}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterKey === activeFilter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Links render as native <a> when configured, or open the preview modal when in draft/concept state.

  return (
    <section id="projects" className="py-20 lg:py-28 border-t border-white/8">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-emerald-400">Portfolio Showcase</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Selected Projects &amp; Concepts
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-300">
              Each project is labeled transparently with its current development stage, architecture,
              and core feature set.
            </p>
          </div>

          {/* Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-slate-950/60 p-1 self-start"
          >
            {FILTERS.map((filter) => (
              <button
                key={filter.value}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeFilter === filter.value
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group glass-surface glass-surface-hover flex flex-col overflow-hidden rounded-2xl"
            >
              {/* 4:3 Preview Image Container */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`Inspect ${project.title} details`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950 text-left focus-visible:outline-none"
              >
                <ProjectImage project={project} />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060913]/85 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-emerald-300">{project.status}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-200 opacity-90 group-hover:text-white">
                    Inspect Preview <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  {/* Quiet 1-line unboxed kicker */}
                  <div className="text-xs font-medium text-slate-400">
                    {project.category} <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>{' '}
                    <span className="text-violet-300">{project.status}</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  {/* Key Features */}
                  <ul className="mt-5 grid grid-cols-1 gap-1.5 sm:grid-cols-2 text-xs text-slate-300">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack & Action Buttons */}
                <div className="mt-6 border-t border-white/8 pt-5">
                  <div className="text-xs text-slate-400">
                    <span className="font-medium text-slate-300">Stack: </span>
                    {project.technologies.join(' · ')}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    {project.githubUrl && !project.githubUrl.includes('your-github') ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white hover:border-emerald-400/50 hover:bg-white/[0.08] transition-colors whitespace-nowrap shrink-0"
                      >
                        <FolderGit2 className="h-3.5 w-3.5 text-emerald-400" />
                        GitHub
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white hover:border-emerald-400/50 hover:bg-white/[0.08] transition-colors whitespace-nowrap shrink-0"
                      >
                        <FolderGit2 className="h-3.5 w-3.5 text-emerald-400" />
                        GitHub
                      </button>
                    )}

                    {project.isLiveDeployed && project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Preview Details
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Project Preview & Architecture Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 sm:p-6"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-surface relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-slate-900/80 text-slate-300 hover:border-white/25 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-10">
                <p className="text-xs font-medium text-emerald-400">
                  {selectedProject.category}{' '}
                  <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>{' '}
                  {selectedProject.status}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <div className="mt-5 aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 bg-slate-950">
                <ProjectImage project={selectedProject} />
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="text-sm font-semibold text-white">Overview</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {selectedProject.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-white">Development Status &amp; Scope</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {selectedProject.architectureNote}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 border-t border-white/10 pt-5">
                  <div>
                    <h4 className="text-sm font-semibold text-white">Key Capabilities</h4>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
                      {selectedProject.features.map((f) => (
                        <li key={f} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-white">Technology Stack</h4>
                    <div className="mt-2 flex items-start gap-2 text-sm text-slate-300">
                      <Code2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                      <span>{selectedProject.technologies.join(' · ')}</span>
                    </div>

                    <div className="mt-4 rounded-xl border border-white/10 bg-slate-950/60 p-3.5 text-xs text-slate-400">
                      Repository &amp; live demo URLs are editable in{' '}
                      <code className="text-emerald-300">src/data/portfolioData.ts</code> once
                      public deployment is published.
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
                >
                  Discuss a Similar Project
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg border border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/5 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
