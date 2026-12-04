import { Briefcase, GraduationCap, Target } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE, TIMELINE_ENTRIES } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 border-t border-white/8">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-sm font-medium text-emerald-400">About &amp; Background</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              A Little About Me
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300">
              <p>{PROFILE.introduction}</p>
              <p>
                I&apos;m a Computer Science diploma student with a strong interest in Artificial
                Intelligence and Full-Stack Development. My journey in technology is driven by
                curiosity, creativity, and a desire to solve real-world problems.
              </p>
              <p>
                During my internship at Squirrel InfoTech, Satara, I gained practical exposure to
                web development and AI tools. I started with no web development experience and
                gradually worked toward creating animated websites and improving my technical and
                communication skills.
              </p>
              <p>
                I enjoy learning new technologies, developing projects, and turning creative ideas
                into functional applications. My vision is to become an AI Engineer and build
                innovative solutions for businesses worldwide.
              </p>
            </div>
          </motion.div>

          {/* Right Cards Column: Education, Internship, Career Goal */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="glass-surface glass-surface-hover rounded-2xl p-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-emerald-400">Education</div>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white">
                    {PROFILE.education}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">{PROFILE.college}</p>
                  <p className="mt-2 text-xs text-slate-400">
                    Focused on core programming, relational databases, and modern software engineering.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="glass-surface glass-surface-hover rounded-2xl p-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400 border border-violet-500/20">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-violet-400">Internship Experience</div>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white">
                    Web Development Intern · 3 Months
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">Squirrel InfoTech, Satara</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    Progressed from zero web development experience to building animated web interfaces,
                    working with AI tools, and collaborating confidently in a technical team.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="glass-surface glass-surface-hover rounded-2xl p-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Target className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-emerald-400">Career Goal</div>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white">
                    AI Engineering &amp; Global Digital Solutions
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {PROFILE.careerInterests.join(' · ')}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Animated Experience & Learning Timeline */}
        <div id="experience" className="mt-16 pt-14 border-t border-white/8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-violet-400">Journey &amp; Experience</p>
              <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
                Education &amp; Internship Timeline
              </h3>
            </div>
            <p className="text-sm text-slate-400">
              From foundational Computer Science to real-world web engineering
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TIMELINE_ENTRIES.map((entry, idx) => (
              <motion.article
                key={entry.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-surface rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span className="font-mono text-emerald-400">{entry.period}</span>
                    <span className="font-mono text-slate-500 tabular-nums">0{idx + 1}</span>
                  </div>
                  <h4 className="mt-3 font-display text-lg font-semibold text-white">
                    {entry.title}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-violet-300">{entry.organization}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{entry.description}</p>
                </div>

                <ul className="mt-5 space-y-1.5 border-t border-white/8 pt-4 text-xs text-slate-400">
                  {entry.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="text-emerald-400" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
