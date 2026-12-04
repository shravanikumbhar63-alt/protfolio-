import { ArrowRight, Bot, Code2, Cpu, Globe, Layout, ShoppingBag, Sparkles, Workflow } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES } from '../data/portfolioData';

const SERVICE_ICONS = [Globe, Layout, Code2, Sparkles, Bot, ShoppingBag, Cpu, Workflow];

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="py-20 lg:py-28 border-t border-white/8">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-violet-400">Services</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Practical Digital Services I Can Deliver
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-300">
              Focused engineering and UI services tailored for startups, local Indian businesses,
              and international clients seeking reliable modern web solutions.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            Start Your Project With Me
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="glass-surface glass-surface-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold text-white">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/8 pt-4">
                  <div className="text-xs text-slate-400">
                    {service.deliverables.join(' · ')}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    Inquire about this
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
