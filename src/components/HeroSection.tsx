import { ArrowRight, Code2, Cpu, Database, Download, Layers, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { EDITABLE_LINKS, PROFILE } from '../data/portfolioData';

type VisualTab = 'pipeline' | 'fullstack' | 'profile';

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<VisualTab>('pipeline');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.heroRoles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="top" className="relative pt-10 pb-16 lg:pt-16 lg:pb-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-sm font-medium text-slate-400">
              {PROFILE.name} <span aria-hidden="true" className="mx-2 text-slate-600">·</span>{' '}
              {PROFILE.location}
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.65rem)] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              Building Intelligent Digital Experiences with{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-violet-400 bg-clip-text text-transparent">
                AI &amp; Code.
              </span>
            </h1>

            {/* Animated Role Switcher */}
            <div className="mt-5 flex items-center gap-3 text-base sm:text-lg font-medium text-emerald-300 min-h-[28px]">
              <span className="text-slate-500 font-mono text-sm">Role:</span>
              <div className="relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PROFILE.heroRoles[roleIndex]}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block text-emerald-300"
                  >
                    {PROFILE.heroRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
              I&apos;m Shravani, a Computer Science student and aspiring AI Engineer passionate about
              creating innovative software, AI-powered applications, and modern web experiences.
            </p>

            {/* Primary & Supporting Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0 shadow-[0_0_28px_rgba(16,185,129,0.22)]"
              >
                Explore My Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white hover:border-violet-400/50 hover:bg-white/[0.08] transition-colors whitespace-nowrap shrink-0"
              >
                Let&apos;s Work Together
              </a>

              <a
                href={EDITABLE_LINKS.resumeUrl}
                download={EDITABLE_LINKS.resumeFileName}
                className="inline-flex items-center gap-2 px-2 py-2 text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" />
                Download My Resume
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Animated Coding & AI Architecture Visual */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="glass-surface relative flex w-full flex-col justify-between rounded-2xl p-6 overflow-hidden">
              {/* Atmospheric dual-accent radial glow inside card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full bg-violet-500/15 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl"
              />

              {/* Top Interactive Mode Tabs */}
              <div className="relative z-10 flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-1 rounded-lg bg-slate-950/70 p-1 border border-white/5">
                  <button
                    type="button"
                    onClick={() => setActiveTab('pipeline')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      activeTab === 'pipeline'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    AI Flow
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('fullstack')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      activeTab === 'fullstack'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Stack
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('profile')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      activeTab === 'profile'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Profile.ts
                  </button>
                </div>

                <span className="font-mono text-xs text-slate-400 whitespace-nowrap">
                  React · Node · AI
                </span>
              </div>

              {/* Tab Content Viewport */}
              <div className="relative z-10 my-6 flex-1 flex flex-col justify-center">
                {activeTab === 'pipeline' && (
                  <div className="space-y-4">
                    <div className="text-xs font-medium text-slate-400">
                      Intelligent Application Architecture
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                      {[
                        {
                          icon: Code2,
                          title: 'Frontend Interface',
                          detail: 'React, TypeScript & Tailwind CSS',
                          accent: 'text-emerald-400',
                        },
                        {
                          icon: Layers,
                          title: 'API & Business Logic',
                          detail: 'Node.js, Express.js & REST Validation',
                          accent: 'text-violet-400',
                        },
                        {
                          icon: Sparkles,
                          title: 'AI & Automation Layer',
                          detail: 'Workflow Triggers & AI APIs',
                          accent: 'text-emerald-400',
                        },
                        {
                          icon: Database,
                          title: 'Structured Persistence',
                          detail: 'MySQL Relational Data Modeling',
                          accent: 'text-violet-400',
                        },
                      ].map((node, idx) => {
                        const Icon = node.icon;
                        return (
                          <motion.div
                            key={node.title}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.25, delay: idx * 0.06 }}
                            className="flex items-center justify-between gap-4 rounded-xl border border-white/8 bg-slate-950/60 px-4 py-3"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <Icon className={`h-4 w-4 shrink-0 ${node.accent}`} />
                              <div className="min-w-0">
                                <div className="text-sm font-medium text-white truncate">
                                  {node.title}
                                </div>
                                <div className="text-xs text-slate-400 truncate">
                                  {node.detail}
                                </div>
                              </div>
                            </div>
                            <span className="font-mono text-[11px] text-slate-500 tabular-nums shrink-0">
                              0{idx + 1}
                            </span>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {activeTab === 'fullstack' && (
                  <div className="space-y-4">
                    <div className="text-xs font-medium text-slate-400">
                      Core Engineering Toolkit
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { label: 'Languages', value: 'C, C++, Java, Python' },
                        { label: 'Frontend', value: 'React, TypeScript, Tailwind' },
                        { label: 'Backend', value: 'Node.js, Express.js' },
                        { label: 'Database', value: 'MySQL Queries & Schemas' },
                        { label: 'AI Focus', value: 'AI Tools & API Integration' },
                        { label: 'Workflow', value: 'VS Code, Git (Learning)' },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="rounded-xl border border-white/8 bg-slate-950/60 p-3.5"
                        >
                          <div className="text-xs font-medium text-emerald-400">{item.label}</div>
                          <div className="mt-1 text-xs leading-relaxed text-slate-300">
                            {item.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'profile' && (
                  <div className="rounded-xl border border-white/8 bg-slate-950/80 p-4 font-mono text-xs leading-relaxed text-slate-300 overflow-x-auto">
                    <pre className="whitespace-pre-wrap">
                      <span className="text-violet-400">const</span>{' '}
                      <span className="text-emerald-300">developer</span> = {'{\n'}
                      {'  '}name: <span className="text-amber-200">&apos;Shravani Kumbhar&apos;</span>,{'\n'}
                      {'  '}location: <span className="text-amber-200">&apos;Satara, Maharashtra&apos;</span>,{'\n'}
                      {'  '}education: <span className="text-amber-200">&apos;Diploma CS (3rd Yr)&apos;</span>,{'\n'}
                      {'  '}internship: <span className="text-amber-200">&apos;Squirrel InfoTech&apos;</span>,{'\n'}
                      {'  '}focus: [<span className="text-amber-200">&apos;AI&apos;</span>,{' '}
                      <span className="text-amber-200">&apos;Full-Stack&apos;</span>,{' '}
                      <span className="text-amber-200">&apos;Automation&apos;</span>],{'\n'}
                      {'  '}openToWork: <span className="text-emerald-400">true</span>,{'\n'}
                      {'}'};
                    </pre>
                  </div>
                )}
              </div>

              {/* Bottom Summary Strip inside Visual */}
              <div className="relative z-10 flex items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <Cpu className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>Building AI &amp; Web Solutions</span>
                </div>
                <span className="text-slate-500">Satara, IN</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Proof & Credentials Strip Below Hero Split */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {[
            { metric: '3rd Year', label: 'Diploma in Computer Science · KBP Polytechnic, Satara' },
            { metric: '3 Months', label: 'Web Development Internship · Squirrel InfoTech' },
            { metric: '4 Projects', label: 'AI Automation, EdTech & Business Web Concepts' },
            { metric: 'Global Ready', label: 'Open to Internships, Freelance & Collaborations' },
          ].map((item) => (
            <div key={item.metric} className="bg-[#090E1C] px-6 py-5">
              <div className="font-display text-xl font-semibold text-white tabular-nums">
                {item.metric}
              </div>
              <div className="mt-1 text-xs leading-relaxed text-slate-400">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
