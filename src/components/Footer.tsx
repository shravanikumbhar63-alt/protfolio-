import { Mail } from 'lucide-react';
import { EDITABLE_LINKS, PROFILE } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#050811] py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="font-display text-lg font-semibold text-white">
              {PROFILE.name}
            </div>
            <p className="mt-1 text-sm text-slate-400">
              AI Engineer in Progress <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>{' '}
              Full-Stack Developer
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6 text-sm text-slate-400">
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </nav>

          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
            <a
              href={`mailto:${EDITABLE_LINKS.email}`}
              className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>
            {!EDITABLE_LINKS.linkedin.isPlaceholder && EDITABLE_LINKS.linkedin.url && (
              <a
                href={EDITABLE_LINKS.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition-colors"
              >
                LinkedIn
              </a>
            )}
            {!EDITABLE_LINKS.github.isPlaceholder && EDITABLE_LINKS.github.url && (
              <a
                href={EDITABLE_LINKS.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition-colors"
              >
                GitHub
              </a>
            )}
            {!EDITABLE_LINKS.whatsapp.isPlaceholder && EDITABLE_LINKS.whatsapp.url && (
              <a
                href={EDITABLE_LINKS.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition-colors"
              >
                WhatsApp
              </a>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/8 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} {PROFILE.name}. All rights reserved.</p>
          <p>{PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}
