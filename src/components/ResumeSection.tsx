import { Download, Eye, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { EDITABLE_LINKS, PROFILE } from '../data/portfolioData';

export function ResumeSection() {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <section id="resume" className="py-16 lg:py-20 border-t border-white/8">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface relative overflow-hidden rounded-2xl p-8 sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-500/12 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -bottom-24 h-64 w-64 rounded-full bg-violet-500/12 blur-3xl"
          />

          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-sm font-medium text-emerald-400">
                <FileText className="h-4 w-4" />
                <span>Curriculum Vitae</span>
              </div>

              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl [text-wrap:balance]">
                Ready for Internships, Freelance &amp; Engineering Roles
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Download a structured PDF summary of my Diploma in Computer Science at KBP
                Polytechnic Satara, 3-month internship at Squirrel InfoTech, technical stack, and
                project portfolio.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={EDITABLE_LINKS.resumeUrl}
                download={EDITABLE_LINKS.resumeFileName}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" />
                Download My Resume
              </a>

              <button
                type="button"
                onClick={() => setShowPreview((prev) => !prev)}
                aria-expanded={showPreview}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-white hover:border-violet-400/40 hover:bg-white/[0.08] transition-colors whitespace-nowrap shrink-0"
              >
                <Eye className="h-4 w-4 text-violet-400" />
                {showPreview ? 'Hide Summary' : 'Preview Summary'}
              </button>
            </div>
          </div>

          {showPreview && (
            <div className="relative z-10 mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 md:grid-cols-3 text-sm">
              <div>
                <h3 className="font-display font-semibold text-white">Education</h3>
                <p className="mt-1.5 text-slate-300">{PROFILE.education}</p>
                <p className="text-xs text-slate-400">{PROFILE.college}</p>
              </div>
              <div>
                <h3 className="font-display font-semibold text-white">Experience</h3>
                <p className="mt-1.5 text-slate-300">Web Development Intern (3 Months)</p>
                <p className="text-xs text-slate-400">Squirrel InfoTech, Satara</p>
              </div>
              <div>
                <h3 className="font-display font-semibold text-white">Core Focus</h3>
                <p className="mt-1.5 text-slate-300">
                  React, TypeScript, Node.js, Express, MySQL &amp; AI Integration
                </p>
                <p className="text-xs text-slate-400">
                  Editable link in <code className="text-emerald-300">src/data/portfolioData.ts</code>
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
