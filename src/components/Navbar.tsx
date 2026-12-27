import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Command, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE, type ThemeId } from '../data/profile';

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Lab', href: '#lab' },
  { label: 'Work', href: '#projects' },
  { label: 'Exp.', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  theme: ThemeId;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
}

export function Navbar({ theme, onToggleTheme, onOpenPalette }: NavbarProps) {
  const [time, setTime] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const update = () => {
      try {
        setTime(
          new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setTime('IST');
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[var(--bg)]/88 backdrop-blur-md rule-b">
      <motion.div
        style={{ scaleX }}
        className="absolute bottom-[-1px] left-0 right-0 h-[2px] origin-left bg-[var(--accent)]"
      />

      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Wordmark */}
        <a href="#top" className="group flex items-center gap-3">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[var(--accent)] transition-transform group-hover:scale-125" />
          <span className="font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-[0.06em]">
            Bhavya Rattan
          </span>
          <span className="hidden xl:inline-block font-[family-name:var(--font-mono)] text-[11px] text-[var(--ink-faint)]">
            / AI Eng.
          </span>
        </a>

        {/* Center Nav */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-7" aria-label="Primary">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
            >
              {link.label}
              <span className="absolute left-0 bottom-0 h-[1px] w-full origin-right scale-x-0 bg-[var(--accent)] transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Right Controls: 3-Palette Swatches + ⌘K + Clock + GitHub */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Clean Dark / Light Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-full rule-all bg-[var(--bg-card)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Midnight Lime Dark Mode'}
            aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden sm:inline-flex items-center gap-1.5 rule-all bg-[var(--bg-card)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] text-[var(--ink-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
            aria-label="Open command palette"
          >
            <Command className="h-3 w-3" />
            <span>K</span>
          </button>

          <span className="hidden lg:inline-block font-[family-name:var(--font-mono)] text-[11px] tabular-nums text-[var(--ink-faint)]">
            {time} IST
          </span>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 bg-[var(--accent)] text-[var(--accent-ink)] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.1em] hover:opacity-90 transition-opacity"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex md:hidden h-8 w-8 items-center justify-center rule-all"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="overflow-hidden bg-[var(--bg)] rule-t md:hidden"
        >
          <div className="flex flex-col px-5 py-4 gap-1">
            {LINKS.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-3 rule-b font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em]"
              >
                <span>{link.label}</span>
                <span className="text-[var(--ink-faint)]">0{i + 1}</span>
              </a>
            ))}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPalette();
                }}
                className="flex-1 rule-all py-2.5 text-center font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.1em]"
              >
                ⌘K Actions
              </button>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-[var(--accent)] text-[var(--accent-ink)] py-2.5 text-center font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.1em]"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
}
