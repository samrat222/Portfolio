import { useState } from 'react';
import { Icon } from './Icon';

const navItems = ['About', 'Skills', 'Projects', 'Experience', 'Contact'];

export function Navbar({ isDark, onToggleTheme, resumeUrl }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/50 bg-white/[0.78] backdrop-blur-2xl dark:border-white/10 dark:bg-night/[0.72]">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#home" onClick={closeMenu} className="group flex items-center gap-3" aria-label="Go to home">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink text-sm font-bold text-white transition-transform duration-300 group-hover:-rotate-6 dark:bg-white dark:text-night">
            SK
          </span>
          <span className="hidden text-sm font-semibold text-ink dark:text-white sm:block">
            Samrat Kumar Borah
          </span>
        </a>

        <div className="hidden items-center gap-1 rounded-full border border-slate-200 bg-white/80 p-1 shadow-sm dark:border-white/10 dark:bg-white/5 lg:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-ink dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-white"
            aria-label="Toggle dark mode"
          >
            <Icon name={isDark ? 'sun' : 'moon'} className="h-4 w-4" />
          </button>
          <a
            href={resumeUrl}
            download
            className="hidden items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-pine dark:bg-white dark:text-night dark:hover:bg-emerald-100 sm:flex"
          >
            Resume
            <Icon name="download" className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-white lg:hidden"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            <Icon name={isMenuOpen ? 'close' : 'menu'} className="h-4 w-4" />
          </button>
        </div>
      </nav>

      <div
        className={`mobile-menu lg:hidden ${isMenuOpen ? 'mobile-menu-open' : ''}`}
      >
        <div className="mx-auto max-w-7xl px-5 pb-5">
          <div className="rounded-[1.5rem] border border-white/80 bg-white/[0.92] p-2 shadow-lift backdrop-blur-2xl dark:border-white/10 dark:bg-night/[0.94]">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
                className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-100 hover:text-coral dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-cyan-200"
              >
                {item}
                <Icon name="arrow" className="h-4 w-4" />
              </a>
            ))}
            <a
              href={resumeUrl}
              download
              onClick={closeMenu}
              className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pine via-aqua to-coral px-4 py-3 text-sm font-bold text-white shadow-glow"
            >
              Download resume
              <Icon name="download" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
