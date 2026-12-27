import { motion } from 'framer-motion';
import { ACHIEVEMENTS } from '../data/profile';

export function AchievementsSection() {
  return (
    <section id="achievements" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="pb-10 rule-b">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            [ 06 ] — Log &amp; Recognition
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98]">
            Certifications &{' '}
            <span className="font-[family-name:var(--font-serif)] italic font-normal">
              milestones
            </span>
            .
          </h2>
        </div>

        <div className="divide-y divide-[var(--rule)] rule-b">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline hover:bg-[var(--bg-alt)]/55 px-2 transition-colors"
            >
              <span className="sm:col-span-2 font-[family-name:var(--font-mono)] text-xs text-[var(--accent)]">
                {item.year}
              </span>
              <h3 className="sm:col-span-4 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight group-hover:translate-x-1 transition-transform">
                {item.title}
              </h3>
              <span className="sm:col-span-3 font-[family-name:var(--font-mono)] text-xs text-[var(--ink-muted)]">
                {item.issuer}
              </span>
              <p className="sm:col-span-3 text-sm font-[family-name:var(--font-serif)] italic text-[var(--ink-muted)]">
                {item.note}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
