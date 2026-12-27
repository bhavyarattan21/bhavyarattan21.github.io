import { motion } from 'framer-motion';
import { EXPERIENCE } from '../data/profile';

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-20 sm:py-28 rule-b bg-[var(--bg-alt)]/55">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="pb-10 rule-b">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            [ 04 ] — Experience
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98]">
            Production{' '}
            <span className="font-[family-name:var(--font-serif)] italic font-normal">
              exposure
            </span>
            .
          </h2>
        </div>

        {EXPERIENCE.map((exp) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10"
          >
            {/* Left Metadata */}
            <div className="lg:col-span-4 space-y-3">
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                {exp.period}
              </p>
              <h3 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
                {exp.company}
              </h3>
              <p className="font-[family-name:var(--font-serif)] italic text-xl text-[var(--ink-muted)]">
                {exp.role}
              </p>
              <div className="pt-4 flex flex-wrap gap-2">
                {exp.stack.map((s) => (
                  <span
                    key={s}
                    className="rule-all bg-[var(--bg)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.1em]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Story + Modules Grid */}
            <div className="lg:col-span-8 lg:rule-l lg:pl-10 space-y-8">
              <p className="font-[family-name:var(--font-serif)] text-xl sm:text-2xl leading-relaxed text-[var(--ink)]">
                {exp.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 rule-t rule-l">
                {exp.modules.map((mod, idx) => (
                  <motion.div
                    key={mod.name}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08 }}
                    className="p-5 sm:p-6 rule-r rule-b bg-[var(--bg)] hover:bg-[var(--bg-card)] transition-colors"
                  >
                    <p className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--accent)] mb-2">
                      MOD. 0{idx + 1}
                    </p>
                    <h4 className="font-[family-name:var(--font-display)] text-lg font-bold">
                      {mod.name}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {mod.detail}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
