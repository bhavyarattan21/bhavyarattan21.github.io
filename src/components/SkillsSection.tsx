import { motion } from 'framer-motion';
import { SKILL_COLUMNS } from '../data/profile';

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 sm:py-28 rule-b">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 rule-b">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              [ 05 ] — Stack &amp; Craft
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98]">
              Technical{' '}
              <span className="font-[family-name:var(--font-serif)] italic font-normal">
                inventory
              </span>
              .
            </h2>
          </div>
          <p className="max-w-xs font-[family-name:var(--font-mono)] text-xs text-[var(--ink-muted)] leading-relaxed">
            Built across Python ML pipelines, LLM evaluation work, and typed web engineering.
          </p>
        </div>

        {/* 4-Column Ruled Swiss Index */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_COLUMNS.map((col, cIdx) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: cIdx * 0.08 }}
              className={`py-8 sm:py-10 px-0 sm:px-6 ${cIdx === 0 ? 'lg:pl-0' : 'lg:rule-l'} ${
                cIdx % 2 !== 0 ? 'sm:rule-l' : ''
              } ${cIdx >= 2 ? 'rule-t lg:border-t-0' : ''}`}
            >
              <div className="flex items-baseline justify-between pb-4 rule-b mb-5">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight">
                  {col.title}
                </h3>
                <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--accent)]">
                  [{col.index}]
                </span>
              </div>
              <ul className="space-y-2.5">
                {col.items.map((item) => (
                  <li
                    key={item}
                    className="group flex items-center justify-between text-sm text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">{item}</span>
                    <span className="h-1 w-1 rounded-full bg-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
