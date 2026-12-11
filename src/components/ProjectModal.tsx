import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, Sparkles, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="lp-card relative w-full max-w-xl rounded-3xl p-6 sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--ink-border)] bg-[var(--bg-surface-raised)] text-[var(--text-primary)] transition hover:bg-[#FF4D29] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[var(--ink-border)] bg-[var(--bg-tint-yellow)] px-3 py-0.5 text-xs font-extrabold text-[var(--text-primary)]">
                {project.category}
              </span>
              <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-raised)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--text-secondary)]">
                {project.metricBadge}
              </span>
            </div>

            <h3 className="font-display mt-3 text-2xl font-extrabold text-[var(--text-primary)]">
              {project.title}
            </h3>
            <p className="text-sm font-bold text-[var(--text-accent)]">
              {project.subtitle}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.description}
            </p>

            <div className="lp-ruled mt-5 rounded-2xl border-2 border-[var(--ink-border)] p-4">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-[var(--text-accent)] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Architecture &amp; Key Highlights
              </div>
              <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#FF4D29]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5">
              <div className="mb-2 text-xs font-extrabold tracking-wider text-[var(--text-muted)] uppercase">
                Tech Stack
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface-raised)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[var(--border-subtle)] pt-4">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="lp-btn lp-cta-gradient inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold text-white"
              >
                <Github className="h-4 w-4" />
                View Repository
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
