import { Award, Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_HISTORY,
  EXPERIENCES,
  PORTFOLIO_PROFILE,
} from '../../data/portfolioData';
import { CurvedArchMilestonesSection } from './CurvedArchMilestonesSection';

const IMPACT_STATS = [
  { value: '~97%', target: 97, prefix: '~', suffix: '%', label: 'Ticket classification accuracy (ResolveAI)' },
  { value: '~40%', target: 40, prefix: '~', suffix: '%', label: 'Fewer unnecessary IoT trips (WasteVision)' },
  { value: '~30%', target: 30, prefix: '~', suffix: '%', label: 'Faster deployments (Codec internship)' },
  { value: '89%+', target: 89, prefix: '', suffix: '%+', label: 'E-waste ML classification (Edunet AICTE)' },
];

export function ExperienceAndEvidenceSection() {
  return (
    <div id="experience" className="scroll-mt-16">
      {/* Soft lavender experience and education band */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-tint-lavender)] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <div className="text-[11px] font-extrabold tracking-[0.16em] text-[var(--text-accent)] uppercase">
              Experience &amp; Academic Track
            </div>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Internships, problem solving,{' '}
              <span className="relative inline-block px-1">
                <span className="relative z-10">and shipping code.</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 280 14"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-1 left-0 h-3 w-full"
                >
                  <path
                    d="M2 5 Q140 2, 278 5 M4 11 Q140 8, 276 11"
                    stroke="#22C55E"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>
            </h2>
          </div>

          <div data-scroll="exp-grid" className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
            {/* Two Real Internships */}
            {EXPERIENCES.map((exp, idx) => (
              <div
                key={exp.id}
                data-scroll="exp-card"
                className="lp-card relative flex flex-col justify-between rounded-2xl p-6"
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rounded-xs ${
                    idx === 0 ? 'lp-tape-pink -rotate-1' : 'lp-tape rotate-1'
                  }`}
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ink-border)] bg-[var(--bg-tint-yellow)] px-3 py-0.5 text-xs font-extrabold text-[var(--text-primary)]">
                      <Briefcase className="h-3.5 w-3.5" />
                      {exp.badgeVariant === 'codec' ? 'Full-Stack' : 'AI / ML'}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--text-muted)]">
                      <MapPin className="h-3 w-3" />
                      {exp.location}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-xl font-extrabold text-[var(--text-primary)]">
                    {exp.company}
                  </h3>
                  <div className="text-sm font-bold text-[var(--text-accent)]">
                    {exp.role}
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)]">
                    <Calendar className="h-3.5 w-3.5" />
                    {exp.period}
                  </div>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {exp.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF4D29]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}

            {/* Academic Foundation Card */}
            <div data-scroll="exp-card" className="lp-card relative rounded-2xl p-6">
              <span
                aria-hidden="true"
                className="lp-tape-mint pointer-events-none absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-1 rounded-xs"
              />

              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ink-border)] bg-[var(--bg-tint-blue)] px-3 py-0.5 text-xs font-extrabold text-[var(--text-primary)]">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Education
                </span>
                <span className="font-mono text-[11px] font-bold text-[var(--text-positive)]">
                  ● 2023–Present
                </span>
              </div>

              <div className="mt-4 space-y-4">
                {EDUCATION_HISTORY.map((edu) => (
                  <div
                    key={edu.id}
                    className="border-b border-[var(--border-subtle)] pb-3 last:border-b-0 last:pb-0"
                  >
                    <div className="text-sm font-extrabold text-[var(--text-primary)]">
                      {edu.degree}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      {edu.institution}
                    </div>
                    <div className="mt-1 font-mono text-[11px] font-semibold text-[var(--text-accent)]">
                      {edu.period}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Taped Mint Evidence Card + Impact Stats + Certifications Stack */}
      <section
        id="credentials"
        className="scroll-mt-16 px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-5xl">
          {/* Curved Overhead Dashed Arch + 3 Tilted Pastel Milestone Cards */}
          <CurvedArchMilestonesSection />

          {/* 4-Column Metrics Strip */}
          <div className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border-2 border-[var(--ink-border)] bg-[var(--bg-surface)] p-6 shadow-[4px_4px_0_var(--ink-border)] md:grid-cols-4">
            {IMPACT_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  data-scroll="stat-value"
                  data-target={stat.target}
                  data-prefix={stat.prefix}
                  data-suffix={stat.suffix}
                  className="font-display text-3xl font-extrabold tracking-tight text-[#FF4D29]"
                >
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Stacked certifications and soft skills */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="text-[11px] font-extrabold tracking-[0.16em] text-[var(--text-accent)] uppercase">
                Verified Learning
              </div>
              <h3 className="font-display mt-1 text-2xl font-extrabold text-[var(--text-primary)]">
                Certifications
              </h3>

              <div
                data-scroll="cert-list"
                className="mt-4 divide-y divide-[var(--border-subtle)] overflow-hidden rounded-2xl border-2 border-[var(--ink-border)] bg-[var(--bg-surface)] shadow-[4px_4px_0_var(--ink-border)]"
              >
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.id}
                    data-scroll="cert-row"
                    className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-[var(--bg-surface-raised)]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--ink-border)] bg-[var(--bg-tint-yellow)] text-[#BF2F12]">
                        <Award className="h-4 w-4" />
                      </span>
                      <span className="text-sm font-bold text-[var(--text-primary)]">
                        {cert.title}
                      </span>
                    </div>
                    <span className="shrink-0 font-mono text-xs font-semibold text-[var(--text-secondary)]">
                      {cert.issuer}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="text-[11px] font-extrabold tracking-[0.16em] text-[var(--text-accent)] uppercase">
                Team &amp; Delivery
              </div>
              <h3 className="font-display mt-1 text-2xl font-extrabold text-[var(--text-primary)]">
                How I collaborate
              </h3>

              <div className="lp-card mt-4 rounded-2xl p-5">
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  Practical strengths built across hackathons, team projects, and remote internships:
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {PORTFOLIO_PROFILE.softSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[var(--ink-border)] bg-[var(--bg-surface-raised)] px-3.5 py-1.5 text-xs font-bold text-[var(--text-primary)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
