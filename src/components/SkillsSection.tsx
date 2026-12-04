import { Bot, Code2, Database, GitBranch, Layout, Terminal } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';

const GROUP_ICONS: Record<string, typeof Code2> = {
  languages: Terminal,
  frontend: Layout,
  backend: Database,
  'ai-tools': Bot,
};

export function SkillsSection() {
  const [selectedGroup, setSelectedGroup] = useState<string>('all');

  const visibleGroups =
    selectedGroup === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === selectedGroup);

  return (
    <section id="skills" className="py-20 lg:py-28 border-t border-white/8">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-emerald-400">Technical Skills</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Languages, Frameworks &amp; AI Tooling
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-300">
              A transparent view of the technologies I build with today and the engineering tools I
              am actively practicing.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-slate-950/60 p-1 self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedGroup === 'all'}
              onClick={() => setSelectedGroup('all')}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedGroup === 'all'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              All Skills
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selectedGroup === group.id}
                onClick={() => setSelectedGroup(group.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedGroup === group.id
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {group.title.replace(' Development', '').replace('Programming ', '')}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleGroups.map((group, groupIdx) => {
            const GroupIcon = GROUP_ICONS[group.id] || Code2;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: groupIdx * 0.06 }}
                className="glass-surface glass-surface-hover rounded-2xl p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <GroupIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {group.title}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {group.items.length} technologies
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">{group.summary}</p>

                <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {group.items.map((skill) => {
                    const isLearning = skill.stage === 'Learning';
                    return (
                      <div
                        key={skill.name}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-slate-950/60 px-4 py-3"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {isLearning ? (
                            <GitBranch className="h-4 w-4 shrink-0 text-violet-400" />
                          ) : (
                            <Code2 className="h-4 w-4 shrink-0 text-emerald-400" />
                          )}
                          <span className="text-sm font-medium text-white truncate">
                            {skill.name}
                          </span>
                        </div>
                        <span
                          className={`text-xs shrink-0 ${
                            isLearning ? 'text-violet-300' : 'text-slate-400'
                          }`}
                        >
                          {skill.stage}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
