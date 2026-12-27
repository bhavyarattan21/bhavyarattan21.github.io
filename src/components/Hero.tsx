import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import { PROFILE, type ThemeId } from '../data/profile';
import { NeuralField } from './NeuralField';
import { MagneticButton } from './MagneticButton';
import { AnimatedCounter } from './AnimatedCounter';

const REVEAL = {
  hidden: { y: '105%' },
  visible: (delay: number) => ({
    y: '0%',
    transition: { duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  }),
};

export function Hero({ theme }: { theme: ThemeId }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 68]);
  const canvasScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] pt-16 flex flex-col justify-between overflow-hidden"
    >
      {/* Top Meta Strip */}
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-6 sm:pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 rule-b font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-2 w-2 rounded-full bg-[var(--accent)] animate-pulse" />
            <span>{PROFILE.status}</span>
          </div>
          <div className="flex items-center gap-5">
            <span className="hidden sm:inline">{PROFILE.coords}</span>
            <span>PRESS ⌘K FOR ACTIONS</span>
          </div>
        </div>
      </div>

      {/* Split Editorial Grid */}
      <div className="mx-auto w-full max-w-[1440px] flex-1 px-5 sm:px-8 lg:px-12 py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-stretch">
        {/* Left — Giant Editorial Typography */}
        <motion.div
          style={{ y: titleY }}
          className="lg:col-span-7 flex flex-col justify-between lg:pr-10"
        >
          <div>
            <motion.p
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.78 }}
              className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-4"
            >
              [ 00 ] — Aspiring AI Engineer
            </motion.p>

            <h1 className="font-[family-name:var(--font-display)] font-bold uppercase tracking-[-0.045em] leading-[0.88] text-[clamp(3.3rem,9.2vw,8.2rem)]">
              <span className="block overflow-hidden pb-1">
                <motion.span custom={0.72} initial="hidden" animate="visible" variants={REVEAL} className="block">
                  Bhavya
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  custom={0.82}
                  initial="hidden"
                  animate="visible"
                  variants={REVEAL}
                  className="block font-[family-name:var(--font-serif)] italic font-normal normal-case tracking-[-0.03em] text-[var(--accent)]"
                >
                  Rattan<span className="text-[var(--ink)]">.</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.96 }}
              className="mt-7 max-w-xl text-base sm:text-xl leading-relaxed text-[var(--ink-muted)] font-[family-name:var(--font-serif)]"
            >
              {PROFILE.intro}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.08 }}
            className="mt-10 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              href="#lab"
              strength={0.2}
              className="group inline-flex items-center gap-2.5 bg-[var(--accent)] text-[var(--accent-ink)] px-6 py-3.5 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] hover:opacity-90 transition-opacity"
            >
              Open AI Lab
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              href={PROFILE.resumePath}
              download="Bhavya_Rattan_Resume.pdf"
              strength={0.2}
              className="inline-flex items-center gap-2 rule-all bg-[var(--bg-card)] px-6 py-3.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              Resume PDF
            </MagneticButton>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-3 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors"
            >
              github/{PROFILE.githubHandle}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right — Interactive Neural Graph Lab Frame */}
        <motion.div
          style={{ scale: canvasScale }}
          initial={{ opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: 0.95, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative min-h-[340px] sm:min-h-[420px] lg:min-h-[500px] rule-all bg-[var(--bg-card)] flex flex-col overflow-hidden"
        >
          <div className="flex items-center justify-between px-4 py-2.5 rule-b font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)] bg-[var(--bg)]/60 z-10">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              fig 01. attention_lattice
            </span>
            <span>move or click</span>
          </div>

          <div className="relative flex-1 w-full">
            <NeuralField theme={theme} />

            {/* Rotating Circular Editorial Stamp */}
            <div className="pointer-events-none absolute right-5 bottom-5 h-24 w-24 sm:h-28 sm:w-28">
              <svg viewBox="0 0 120 120" className="h-full w-full animate-slow-spin">
                <defs>
                  <path
                    id="stampCircle"
                    d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text
                  fill="var(--ink)"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="2.8"
                  opacity="0.72"
                >
                  <textPath href="#stampCircle">
                    • AI ENGINEER • NEW DELHI • 2026
                  </textPath>
                </text>
              </svg>
              <span className="absolute inset-0 flex items-center justify-center font-[family-name:var(--font-serif)] italic text-lg text-[var(--accent)]">
                BR
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between px-4 py-2.5 rule-t font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-[var(--ink-faint)] bg-[var(--bg)]/60 z-10">
            <span>{PROFILE.motto}</span>
            <span>28 repos</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Stats Strip with Animated Counters */}
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 rule-t">
          {PROFILE.stats.map((s, idx) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.05 + idx * 0.08 }}
              className={`py-5 px-2 sm:px-5 ${idx % 2 !== 0 ? 'rule-l' : ''} ${idx >= 2 ? 'rule-t lg:border-t-0 lg:rule-l' : ''}`}
            >
              <p className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-[-0.04em] tabular-nums text-[var(--ink)]">
                <AnimatedCounter value={s.value} />
              </p>
              <p className="mt-1 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
                {s.label}
              </p>
              <p className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--ink-faint)]">
                {s.sub}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
