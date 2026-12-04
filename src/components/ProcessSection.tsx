import { motion } from 'motion/react';
import { WORK_PROCESS } from '../data/portfolioData';

export function ProcessSection() {
  return (
    <section id="process" className="py-20 lg:py-28 border-t border-white/8">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-emerald-400">Methodology</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
            My Work Process
          </h2>
          <p className="mt-3 text-base text-slate-300">
            A structured, transparent 5-step workflow from initial discovery to tested delivery.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-5">
          {WORK_PROCESS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.07 }}
              className="glass-surface relative flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-semibold text-emerald-400 tabular-nums">
                    {item.step}.
                  </span>
                  {idx < WORK_PROCESS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden md:inline-block h-px flex-1 bg-gradient-to-r from-emerald-500/40 to-violet-500/20 ml-2"
                    />
                  )}
                </div>

                <h3 className="mt-4 font-display text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
