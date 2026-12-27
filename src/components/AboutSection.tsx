import { useState } from 'react';
import { motion } from 'framer-motion';
import { PYTHON_DICT_LINES, SGPA_DETAILS } from '../data/profile';

export function AboutSection() {
  const [activeSem, setActiveSem] = useState(3); // default Sem IV (9.00)

  const W = 440;
  const H = 200;
  const padX = 44;
  const padTop = 30;
  const padBot = 36;
  const minS = 7.1;
  const maxS = 9.35;
  const pts = SGPA_DETAILS.map((d, i) => ({
    ...d,
    x: padX + (i / (SGPA_DETAILS.length - 1)) * (W - padX * 2),
    y: padTop + ((maxS - d.score) / (maxS - minS)) * (H - padTop - padBot),
  }));
  const pathD = pts
    .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
    .join(' ');
  const areaD = `${pathD} L ${pts[pts.length - 1].x} ${H - padBot} L ${pts[0].x} ${H - padBot} Z`;

  const focused = SGPA_DETAILS[activeSem];

  return (
    <section id="about" className="relative py-20 sm:py-28 rule-b">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 rule-b">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              [ 01 ] — Profile
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98]">
              Focused on{' '}
              <span className="font-[family-name:var(--font-serif)] italic font-normal text-[var(--accent)]">
                AI systems
              </span>
              , grounded in engineering.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--ink-muted)] font-[family-name:var(--font-mono)]">
            K.R. Mangalam University, Gurugram · BCA (AI &amp; Data Science), 2024–2027.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 rule-b">
          {/* Left: Real GitHub README Python Dictionary */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 py-10 lg:pr-10 lg:rule-r flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--ink-faint)]">
                <span>github/bhavyarattan21/README.md</span>
                <span className="text-[var(--accent)]">bhavya.py</span>
              </div>

              <div className="bg-[var(--bg-code)] text-[#E8E9DF] rule-all p-6 sm:p-8 font-[family-name:var(--font-mono)] text-[12px] sm:text-[13px] leading-[1.85] overflow-x-auto">
                <div className="text-[#858B7D] mb-1"># snapshot mirrored from GitHub</div>
                <div>
                  <span className="text-[#C5F467]">bhavya</span>{' '}
                  <span className="text-[#858B7D]">=</span> {'{'}
                </div>
                {PYTHON_DICT_LINES.map((line, idx) => (
                  <motion.div
                    key={line.key}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.06 * idx, duration: 0.38 }}
                    className="pl-5 sm:pl-7 whitespace-nowrap"
                  >
                    <span className="text-[#9AA092]">&quot;{line.key}&quot;</span>
                    <span className="text-[#6E7368]">: </span>
                    <span className={line.key === 'repos' ? 'text-[#C5F467]' : 'text-[#E8E9DF]'}>
                      {line.value}
                    </span>
                    <span className="text-[#6E7368]">,</span>
                  </motion.div>
                ))}
                <div>{'}'}</div>
              </div>
            </div>

            <p className="mt-6 text-lg leading-relaxed text-[var(--ink-muted)] font-[family-name:var(--font-serif)]">
              Currently building <span className="text-[var(--ink)] italic">time-series forecasting</span> models for smart cities and{' '}
              <span className="text-[var(--ink)] italic">JansetuAI</span>, while exploring how to evaluate and defend LLM systems against prompt injection.
            </p>
          </motion.div>

          {/* Right: Interactive SGPA Trajectory Graph */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 py-10 lg:pl-10 flex flex-col justify-between rule-t lg:border-t-0"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                  Interactive Graph · Click or hover nodes
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight">
                  SGPA Trajectory
                </h3>
              </div>
              <div className="text-right">
                <p className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--accent)] tabular-nums">
                  +1.52
                </p>
                <p className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--ink-faint)]">
                  Sem II → IV
                </p>
              </div>
            </div>

            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto mt-5 overflow-visible">
              {[7.5, 8.0, 8.5, 9.0].map((v) => {
                const ty = padTop + ((maxS - v) / (maxS - minS)) * (H - padTop - padBot);
                return (
                  <g key={v}>
                    <line
                      x1={padX}
                      y1={ty}
                      x2={W - padX}
                      y2={ty}
                      stroke="var(--rule)"
                      strokeDasharray="3 4"
                    />
                    <text
                      x={6}
                      y={ty + 4}
                      fill="var(--ink-faint)"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {v.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              <motion.path
                d={areaD}
                fill="var(--accent-soft)"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.3 }}
              />

              <motion.path
                d={pathD}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.8"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              />

              {pts.map((p, i) => {
                const isActive = i === activeSem;
                return (
                  <g
                    key={p.sem}
                    onMouseEnter={() => setActiveSem(i)}
                    onClick={() => setActiveSem(i)}
                    className="cursor-pointer"
                  >
                    {isActive && (
                      <circle cx={p.x} cy={p.y} r="13" fill="var(--accent-soft)" />
                    )}
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={isActive ? 7 : 5}
                      fill={isActive ? 'var(--accent)' : 'var(--bg)'}
                      stroke="var(--accent)"
                      strokeWidth="2"
                    />
                    <text
                      x={p.x}
                      y={p.y - 14}
                      textAnchor="middle"
                      fill={isActive ? 'var(--accent)' : 'var(--ink)'}
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {p.score.toFixed(2)}
                    </text>
                    <text
                      x={p.x}
                      y={H - 10}
                      textAnchor="middle"
                      fill={isActive ? 'var(--ink)' : 'var(--ink-faint)'}
                      fontSize="10.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {p.sem}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Selected Semester Readout Card */}
            <div className="mt-4 rule-all bg-[var(--bg-card)] p-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                  {focused.sem} · Δ {focused.delta}
                </p>
                <p className="text-sm font-medium text-[var(--ink)] mt-0.5">{focused.focus}</p>
              </div>
              <span className="font-[family-name:var(--font-display)] text-2xl font-bold tabular-nums">
                {focused.score.toFixed(2)}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
