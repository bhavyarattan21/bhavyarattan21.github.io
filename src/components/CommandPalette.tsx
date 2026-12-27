import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Copy,
  Download,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS, type ThemeId } from '../data/profile';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: ThemeId;
  onToggleTheme: () => void;
}

export function CommandPalette({ open, onClose, theme, onToggleTheme }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open) setQuery('');
  }, [open]);

  const actions: {
    group: string;
    label: string;
    hint: string;
    swatch?: string;
    run: () => void;
  }[] = [
    ...['#about', '#lab', '#projects', '#experience', '#skills', '#contact'].map((href) => ({
      group: 'Navigate',
      label: `Go to ${href.replace('#', '').toUpperCase()}`,
      hint: 'Section',
      run: () => {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    })),
    {
      group: 'Theme',
      label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Midnight Lime (Dark)',
      hint: theme === 'dark' ? 'Light' : 'Dark',
      run: () => {
        onToggleTheme();
        onClose();
      },
    },
    {
      group: 'Quick Actions',
      label: copied ? 'Email Copied!' : `Copy ${PROFILE.email}`,
      hint: 'Clipboard',
      run: async () => {
        try {
          await navigator.clipboard.writeText(PROFILE.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          window.location.href = `mailto:${PROFILE.email}`;
        }
      },
    },
    {
      group: 'Quick Actions',
      label: 'Download Resume PDF',
      hint: 'PDF',
      run: () => {
        window.open(PROFILE.resumePath, '_blank');
        onClose();
      },
    },
    ...PROJECTS.map((p) => ({
      group: 'GitHub Repos',
      label: p.title,
      hint: p.language,
      run: () => {
        window.open(p.githubUrl, '_blank', 'noreferrer');
        onClose();
      },
    })),
  ];

  const q = query.trim().toLowerCase();
  const filtered = q
    ? actions.filter(
        (a) =>
          a.label.toLowerCase().includes(q) ||
          a.group.toLowerCase().includes(q) ||
          a.hint.toLowerCase().includes(q)
      )
    : actions;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-start justify-center bg-black/65 pt-[12vh] px-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rule-all bg-[var(--bg)] text-[var(--ink)] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 rule-b">
              <Search className="h-4 w-4 text-[var(--accent)]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, switch palette, open GitHub repo..."
                className="flex-1 bg-transparent text-sm outline-none font-[family-name:var(--font-mono)] placeholder:text-[var(--ink-faint)]"
              />
              <button
                type="button"
                onClick={onClose}
                className="text-[var(--ink-faint)] hover:text-[var(--ink)]"
                aria-label="Close command palette"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto divide-y divide-[var(--rule)]">
              {filtered.length === 0 ? (
                <div className="p-8 text-center font-[family-name:var(--font-mono)] text-xs text-[var(--ink-faint)]">
                  No matches for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={`${item.group}-${item.label}-${idx}`}
                    type="button"
                    onClick={item.run}
                    className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-[var(--bg-card)] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {'swatch' in item && item.swatch ? (
                        <span
                          className="h-3 w-3 rounded-full shrink-0 border border-white/20"
                          style={{ backgroundColor: item.swatch }}
                        />
                      ) : item.group === 'GitHub Repos' ? (
                        <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)] shrink-0" />
                      ) : item.group === 'Quick Actions' ? (
                        item.hint === 'PDF' ? (
                          <Download className="h-3.5 w-3.5 text-[var(--ink-muted)] shrink-0" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 text-[var(--ink-muted)] shrink-0" />
                        )
                      ) : item.group === 'Theme' ? (
                        theme === 'dark' ? (
                          <Sun className="h-3.5 w-3.5 text-[var(--accent)] shrink-0" />
                        ) : (
                          <Moon className="h-3.5 w-3.5 text-[var(--accent)] shrink-0" />
                        )
                      ) : (
                        <Terminal className="h-3.5 w-3.5 text-[var(--ink-muted)] shrink-0" />
                      )}
                      <span className="truncate text-sm font-medium">{item.label}</span>
                    </div>
                    <span className="shrink-0 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.1em] text-[var(--ink-faint)]">
                      {item.hint}
                    </span>
                  </button>
                ))
              )}
            </div>

            <div className="px-4 py-2.5 rule-t bg-[var(--bg-alt)] flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] text-[var(--ink-faint)]">
              <span>↑↓ browse · enter select</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
