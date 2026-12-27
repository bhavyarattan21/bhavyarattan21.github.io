import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { PROJECTS, type ProjectCategory } from '../data/profile';

const CATEGORIES: ProjectCategory[] = ['All', 'AI & LLMs', 'Data & ML', 'Systems & Web'];

export function ProjectsSection() {
  const [category, setCategory] = useState<ProjectCategory>('All');
  const [expandedId, setExpandedId] = useState<string>('jansetu-ai');

  const filtered =
    category === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  return (
    <section id="projects" className="relative py-20 sm:py-28 rule-b">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header + Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 rule-b">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              [ 03 ] — Selected Work ({filtered.length})
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98]">
              Project{' '}
              <span className="font-[family-name:var(--font-serif)] italic font-normal">
                index
              </span>
              .
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5 sm:gap-7">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    const first =
                      cat === 'All' ? PROJECTS[0] : PROJECTS.find((p) => p.category === cat);
                    if (first) setExpandedId(first.id);
                  }}
                  className={`relative pb-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? 'text-[var(--ink)] font-semibold'
                      : 'text-[var(--ink-faint)] hover:text-[var(--ink)]'
                  }`}
                >
                  {cat}
                  {active && (
                    <motion.span
                      layoutId="workFilterUnderline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[var(--accent)]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Editorial Ruled Ledger */}
        <div>
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const isOpen = expandedId === project.id;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  className="rule-b"
                >
                  {/* Main Row Trigger */}
                  <button
                    type="button"
                    data-cursor={isOpen ? 'CLOSE' : 'OPEN'}
                    onClick={() => setExpandedId(isOpen ? '' : project.id)}
                    className="group relative w-full text-left py-7 sm:py-9 px-2 sm:px-4 grid grid-cols-12 gap-3 sm:gap-6 items-center overflow-hidden transition-colors hover:bg-[var(--bg-alt)]/65"
                  >
                    {/* Index */}
                    <span className="col-span-2 sm:col-span-1 font-[family-name:var(--font-mono)] text-xs sm:text-sm text-[var(--ink-faint)] group-hover:text-[var(--accent)] transition-colors">
                      {project.index}
                    </span>

                    {/* Title + Tagline */}
                    <div className="col-span-8 sm:col-span-6 lg:col-span-6">
                      <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-4xl font-bold tracking-[-0.03em] leading-tight transition-transform duration-300 group-hover:translate-x-2">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[var(--ink-muted)] font-[family-name:var(--font-serif)] italic">
                        {project.tagline}
                      </p>
                    </div>

                    {/* Category & Year */}
                    <div className="hidden sm:flex sm:col-span-3 lg:col-span-3 flex-col items-start gap-1">
                      <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[var(--ink)]">
                        {project.category}
                      </span>
                      <span className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--ink-faint)]">
                        {project.language} · {project.year}
                      </span>
                    </div>

                    {/* Status + Toggle Icon */}
                    <div className="col-span-2 flex items-center justify-end gap-3">
                      <span className="hidden lg:inline-block font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.12em] px-2 py-0.5 rule-all text-[var(--ink-muted)]">
                        {project.status}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full rule-all group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent-ink)] transition-colors">
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </div>
                  </button>

                  {/* Animated Accordion Dossier */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden bg-[var(--bg-card)]"
                      >
                        <div className="px-4 sm:px-8 lg:px-14 py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 rule-t">
                          {/* Summary + Highlights */}
                          <div className="lg:col-span-7 space-y-5">
                            <p className="font-[family-name:var(--font-serif)] text-lg sm:text-xl leading-relaxed text-[var(--ink)]">
                              {project.summary}
                            </p>
                            <ul className="space-y-2.5">
                              {project.highlights.map((h) => (
                                <li
                                  key={h}
                                  className="flex items-start gap-3 text-sm text-[var(--ink-muted)]"
                                >
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]" />
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="flex flex-wrap gap-2 pt-2">
                              {project.tech.map((t) => (
                                <span
                                  key={t}
                                  className="rule-all bg-[var(--bg)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[var(--ink)]"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Metrics + Direct Real GitHub Link */}
                          <div className="lg:col-span-5 flex flex-col justify-between gap-6 lg:rule-l lg:pl-8">
                            <div className="grid grid-cols-3 gap-3">
                              {project.metrics.map((m) => (
                                <div key={m.label} className="rule-t pt-3">
                                  <p className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold leading-tight">
                                    {m.value}
                                  </p>
                                  <p className="mt-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.1em] text-[var(--ink-faint)]">
                                    {m.label}
                                  </p>
                                </div>
                              ))}
                            </div>

                            <div className="flex flex-col sm:flex-row lg:flex-col items-start gap-3">
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="group/link inline-flex items-center justify-between gap-4 w-full sm:w-auto lg:w-full bg-[var(--ink)] text-[var(--bg)] px-5 py-3.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
                              >
                                <span className="truncate">{project.repoName}</span>
                                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Footer note linking to all 28 repos */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 font-[family-name:var(--font-mono)] text-xs text-[var(--ink-muted)]">
          <span>Showing 7 highlighted repositories out of 28 public repos.</span>
          <a
            href="https://github.com/bhavyarattan21?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--accent)] underline underline-offset-4 transition-colors"
          >
            View all repositories on GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
