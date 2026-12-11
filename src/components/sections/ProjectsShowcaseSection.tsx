import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../../data/portfolioData';
import { BridgeWindmillSectionTracker } from '../scroll/SectionScrollBridges';

interface ProjectsShowcaseSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectCardPreview({ project }: { project: ProjectItem }) {
  const previewUrl =
    project.id === 'lobby'
      ? 'lobby.campus / orders'
      : project.id === 'wastevision'
        ? 'wastevision / network'
        : 'resolveai / inbox';

  return (
    <div
      aria-hidden="true"
      className={`project-card-art project-card-art--${project.id}`}
    >
      <div className="project-card-art__chrome">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#FF5F56]" />
          <span className="h-2 w-2 rounded-full bg-[#FFBD2E]" />
          <span className="h-2 w-2 rounded-full bg-[#27C93F]" />
        </div>
        <span className="font-mono text-[10px] font-semibold text-[#6B7180]">
          {previewUrl}
        </span>
        <span className="project-card-art__repo">
          <Github />
          repo
        </span>
        <span className="project-card-art__live">
          <span />
          LIVE
        </span>
      </div>

      {project.id === 'lobby' && (
        <div className="project-card-art__lobby">
          <div className="project-lobby-orders">
            <div className="flex items-center justify-between">
              <span className="font-display text-[11px] font-extrabold text-[#0A0D16]">
                Campus orders
              </span>
              <span className="rounded-full bg-[#FFF1EC] px-2 py-0.5 text-[9px] font-bold text-[#BF2F12]">
                4 ROLES
              </span>
            </div>
            <div className="project-lobby-order">
              <span className="project-lobby-order__icon">01</span>
              <span className="min-w-0 flex-1">
                <b>Book bundle</b>
                <small>Student · paid</small>
              </span>
              <span className="project-lobby-order__state">Packed</span>
            </div>
            <div className="project-lobby-order project-lobby-order--second">
              <span className="project-lobby-order__icon">02</span>
              <span className="min-w-0 flex-1">
                <b>Campus lunch</b>
                <small>Vendor · preparing</small>
              </span>
              <span className="project-lobby-order__state">Live</span>
            </div>
            <div className="project-lobby-route">
              <span className="project-lobby-route__dot" />
              <span className="project-lobby-route__line" />
              <span className="project-lobby-route__dot project-lobby-route__dot--end" />
              <span>OTP verified delivery</span>
            </div>
          </div>
          <div className="project-lobby-chat">
            <span className="font-mono text-[9px] font-bold text-[#BF2F12]">
              SOCKET.IO · LIVE
            </span>
            <span className="project-lobby-chat__bubble">Your order is on its way!</span>
            <span className="project-lobby-chat__typing"><i /><i /><i /></span>
          </div>
        </div>
      )}

      {project.id === 'wastevision' && (
        <div className="project-card-art__waste">
          <div className="project-waste-summary">
            <div>
              <span className="font-mono text-[9px] font-bold tracking-wider text-[#5B6172] uppercase">
                Network health
              </span>
              <strong>52 <small>/ 55 bins online</small></strong>
            </div>
            <div className="project-waste-gauge">
              <span>72%</span>
              <small>FULL</small>
            </div>
          </div>
          <div className="project-waste-bin">
            <div className="project-waste-bin__lid" />
            <div className="project-waste-bin__body">
              <div className="project-waste-bin__fill"><span /></div>
            </div>
            <span className="project-waste-bin__sensor" />
          </div>
          <div className="project-waste-alert">
            <span className="project-waste-alert__pulse" />
            <span><b>BIN-024</b> · collection scheduled</span>
            <span className="font-mono text-[9px] font-bold text-[#047857]">AUTO</span>
          </div>
          <div className="project-waste-chart" aria-hidden="true">
            <i /><i /><i /><i /><i /><i /><i />
          </div>
        </div>
      )}

      {project.id === 'resolveai' && (
        <div className="project-card-art__resolve">
          <div className="project-resolve-inbox">
            <span className="font-mono text-[9px] font-bold tracking-wider text-[#6B7180] uppercase">
              Support inbox
            </span>
            <div className="project-resolve-ticket">
              <span className="project-resolve-ticket__icon">?</span>
              <span><b>Refund still pending</b><small>Order #2841 · 2 min ago</small></span>
              <span className="project-resolve-priority">HIGH</span>
            </div>
            <div className="project-resolve-ticket project-resolve-ticket--muted">
              <span className="project-resolve-ticket__icon">↗</span>
              <span><b>Update delivery address</b><small>Account · 8 min ago</small></span>
            </div>
          </div>
          <div className="project-resolve-ai">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-[10px] font-extrabold text-[#0A0D16]">
                ✦ Gemini · RAG reply
              </span>
              <span className="project-resolve-confidence">97% match</span>
            </div>
            <p>“I found your order. Your refund is being processed…”</p>
            <span className="project-resolve-typing"><i /><i /><i /> drafting response</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function ProjectsShowcaseSection({
  onSelectProject,
}: ProjectsShowcaseSectionProps) {
  return (
    <section
      id="projects"
      className="relative scroll-mt-16 px-4 py-12 sm:px-6 lg:px-8"
    >
      <BridgeWindmillSectionTracker />
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <div className="inline-flex items-center justify-center gap-2 text-[11px] font-extrabold tracking-[0.16em] text-[var(--text-accent)] uppercase">
            <svg
              data-bridge-el="windmill-mobile-svg"
              aria-hidden="true"
              viewBox="0 0 140 140"
              className="h-5 w-5 shrink-0 xl:hidden"
            >
              <g stroke="#0A0D16" strokeWidth="4" strokeLinejoin="round">
                <path d="M 70 70 C 40 70, 22 48, 28 18 C 58 18, 70 40, 70 70 Z" fill="#FF7352" />
                <path d="M 70 70 C 70 40, 92 22, 122 28 C 122 58, 100 70, 70 70 Z" fill="#A855F7" />
                <path d="M 70 70 C 100 70, 118 92, 112 122 C 82 122, 70 100, 70 70 Z" fill="#38BDF8" />
                <path d="M 70 70 C 70 100, 48 118, 18 112 C 18 82, 40 70, 70 70 Z" fill="#F9A8D4" />
                <circle cx="70" cy="70" r="10" fill="#FAF6F0" />
              </g>
            </svg>
            <span>Selected Work · 3 Shipped Systems</span>
          </div>
          <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Real products, full-stack to{' '}
            <span className="relative inline-block px-1">
              <span className="relative z-10">production.</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 230 14"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -bottom-1 left-0 h-3 w-full"
              >
                <path
                  d="M2 5 Q115 2, 228 5 M4 11 Q115 8, 226 11"
                  stroke="#22C55E"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
            Explore three shipped systems through live interface sketches, or open a case study for the full build.
          </p>
        </div>

        <div
          data-scroll="project-strip"
          className="mt-10 grid grid-cols-1 items-stretch gap-5 md:grid-cols-3"
        >
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              data-scroll="project-strip-card"
              className="lp-card group flex h-full flex-col rounded-2xl p-4 text-left transition-transform duration-200 hover:-translate-y-1 sm:p-5"
            >
              <ProjectCardPreview project={project} />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-[var(--ink-border)] bg-[var(--bg-tint-yellow)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--text-primary)]">
                    {project.category}
                  </span>
                  <span className="max-w-[52%] break-words text-right font-mono text-[9px] font-bold leading-tight text-[var(--text-accent)]">
                    {project.metricBadge}
                  </span>
                </div>
                <h3 className="font-display mt-3 text-xl font-extrabold text-[var(--text-primary)]">
                  {project.title}
                </h3>
                <p className="mt-1 text-[11px] font-bold tracking-wide text-[var(--text-accent)]">
                  {project.subtitle}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {project.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-raised)] px-3 py-1.5 text-xs font-bold text-[var(--text-primary)] transition hover:border-[#FF4D29] hover:text-[#BF2F12]"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-1 rounded-full bg-[#0A0D16] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#FF4D29]"
                >
                  See more
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
