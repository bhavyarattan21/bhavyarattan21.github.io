import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { MagneticButton } from './MagneticButton';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="relative bg-[var(--footer-bg)] text-[var(--footer-ink)] pt-24 pb-12 sm:pt-32 overflow-hidden rule-t"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/15 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[var(--footer-muted)]">
          <span className="text-[var(--accent)]">[ 07 ] — Contact</span>
          <span>Available for AI Engineering &amp; Data Science Roles</span>
        </div>

        <div className="py-14 sm:py-20">
          <motion.h2
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-[family-name:var(--font-display)] font-bold uppercase tracking-[-0.045em] leading-[0.88] text-[clamp(3.2rem,11vw,9.5rem)]"
          >
            Let&apos;s{' '}
            <span className="font-[family-name:var(--font-serif)] italic font-normal normal-case text-[var(--accent)]">
              talk
            </span>
            .
          </motion.h2>

          <p className="mt-6 max-w-xl font-[family-name:var(--font-serif)] text-lg sm:text-2xl text-[var(--footer-muted)] leading-relaxed">
            Whether you&apos;re hiring an aspiring AI engineer, collaborating on LLM security research, or building something ambitious—drop a note.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton
              href={`mailto:${PROFILE.email}`}
              strength={0.22}
              className="inline-flex items-center gap-2.5 bg-[var(--accent)] text-[var(--accent-ink)] px-7 py-4 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] hover:opacity-90 transition-opacity"
            >
              Email Bhavya
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 border border-white/20 px-6 py-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[var(--footer-ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied Address' : PROFILE.email}
            </button>

            <a
              href={PROFILE.resumePath}
              download="Bhavya_Rattan_Resume.pdf"
              className="inline-flex items-center gap-2 border border-white/20 px-6 py-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[var(--footer-muted)] hover:text-[var(--footer-ink)] hover:border-white/50 transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              Resume PDF
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-white/15 pt-8 gap-6 font-[family-name:var(--font-mono)] text-xs">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between py-2 text-[var(--footer-muted)] hover:text-[var(--footer-ink)] transition-colors"
          >
            <span>GITHUB / {PROFILE.githubHandle}</span>
            <ArrowUpRight className="h-4 w-4 group-hover:text-[var(--accent)] transition-colors" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between py-2 text-[var(--footer-muted)] hover:text-[var(--footer-ink)] transition-colors"
          >
            <span>LINKEDIN / {PROFILE.linkedinHandle}</span>
            <ArrowUpRight className="h-4 w-4 group-hover:text-[var(--accent)] transition-colors" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="group flex items-center justify-between py-2 text-[var(--footer-muted)] hover:text-[var(--footer-ink)] transition-colors"
          >
            <span>EMAIL / {PROFILE.email}</span>
            <ArrowUpRight className="h-4 w-4 group-hover:text-[var(--accent)] transition-colors" />
          </a>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[var(--footer-muted)]">
          <span>© {new Date().getFullYear()} Bhavya Rattan — New Delhi, India</span>
          <span>&ldquo;{PROFILE.motto}&rdquo;</span>
        </div>
      </div>
    </footer>
  );
}
