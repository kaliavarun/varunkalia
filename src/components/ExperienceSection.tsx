import { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  Cpu,
  Database,
  GitBranch,
  Globe,
  Layers,
  Search,
  Shield,
  Zap,
} from 'lucide-react';
import {
  EXPERIENCES,
  type DeliverableTile,
  type DomainCategory,
} from '../data/profile';
import { ScrollReveal, ScrollSectionHeader } from './ScrollMotion';

const DOMAIN_FILTERS: DomainCategory[] = [
  'All',
  'Banking & Markets',
  'Public Sector',
  'Platform',
];

function TileIcon({ icon }: { icon: DeliverableTile['icon'] }) {
  const props = { size: 14, className: 'text-accent-text shrink-0' };
  switch (icon) {
    case 'search':
      return <Search {...props} />;
    case 'cpu':
      return <Cpu {...props} />;
    case 'git':
      return <GitBranch {...props} />;
    case 'database':
      return <Database {...props} />;
    case 'shield':
      return <Shield {...props} />;
    case 'globe':
      return <Globe {...props} />;
    case 'zap':
      return <Zap {...props} />;
    case 'layers':
      return <Layers {...props} />;
  }
}

export function ExperienceSection() {
  const [selectedDomain, setSelectedDomain] = useState<DomainCategory>('All');
  const timelineRef = useRef<HTMLDivElement>(null);

  // Reversible scroll-scrubbed vertical timeline progress spine
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 68%'],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
  });

  const filtered =
    selectedDomain === 'All'
      ? EXPERIENCES
      : EXPERIENCES.filter((e) => e.domain === selectedDomain);

  return (
    <section id="work" className="py-12 border-b border-edge">
      <ScrollSectionHeader
        index="01"
        eyebrow="PRODUCTION TRACK RECORD"
        title="Enterprise Work & Impact"
        rightSlot={
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter roles by sector"
          >
            {DOMAIN_FILTERS.map((domain) => {
              const active = selectedDomain === domain;
              return (
                <button
                  key={domain}
                  type="button"
                  onClick={() => setSelectedDomain(domain)}
                  className={`btn btn-sm ${active ? 'btn-primary' : ''}`}
                >
                  {domain}
                </button>
              );
            })}
          </div>
        }
      />

      {/* Timeline Container with Scroll-Scrubbed Spine */}
      <div ref={timelineRef} className="relative pl-6 sm:pl-9">
        {/* Static Hairline Rail */}
        <div className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-[2px] bg-edge" />
        {/* Scroll-Scrubbed Accent Rail (Grows on Scroll Down, Retracts on Scroll Up) */}
        <motion.div
          style={{ scaleY: spineScaleY }}
          className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-[2px] bg-accent origin-top"
        />

        <div className="space-y-5">
          {filtered.map((exp, idx) => (
            <div key={exp.id} className="relative">
              {/* Square Precision Timeline Node */}
              <motion.div
                initial={{ scale: 0.6, opacity: 0.4 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: false, amount: 0.4 }}
                transition={{ duration: 0.25 }}
                className={`absolute -left-6 sm:-left-9 top-5 w-4 h-4 sm:w-6 sm:h-6 rounded-[2px] border flex items-center justify-center font-mono text-[10px] font-bold ${
                  exp.current
                    ? 'bg-accent border-accent text-[var(--on-solid)]'
                    : 'bg-card border-edge-strong text-ink-muted'
                }`}
              >
                {idx + 1}
              </motion.div>

              <ScrollReveal direction="right" distance={28}>
                <article
                  className={`card p-5 ${
                    exp.current ? 'border-l-[3px] border-l-accent' : ''
                  }`}
                >
                  {/* Compact Role Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-3 border-b border-edge-subtle">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className={`badge badge-${exp.domainBadge}`}>
                          {exp.domain}
                        </span>
                        {exp.current && (
                          <span className="badge badge-success">ACTIVE</span>
                        )}
                        <span className="font-mono text-[11.5px] text-ink-muted">
                          {exp.sectorOrg}
                        </span>
                      </div>
                      <h3 className="text-[17px] font-bold text-ink m-0 leading-snug">
                        {exp.role}
                      </h3>
                    </div>

                    <div className="font-mono text-[12px] tabular-nums sm:text-right shrink-0">
                      <div className="font-bold text-ink">{exp.period}</div>
                      <div className="text-[11px] text-ink-muted">{exp.tenure}</div>
                    </div>
                  </div>

                  {/* Single-Line Punchy Scope */}
                  <p className="text-[13px] text-ink-secondary m-0 mb-3.5">
                    {exp.headline}
                  </p>

                  {/* Visual Bento Deliverable Tiles (Zero Paragraph Walls) */}
                  <div
                    className={`grid grid-cols-1 ${
                      exp.deliverables.length === 3
                        ? 'md:grid-cols-3'
                        : 'md:grid-cols-2'
                    } gap-2.5 mb-3.5`}
                  >
                    {exp.deliverables.map((tile) => (
                      <div
                        key={tile.title}
                        className="sub-panel p-3 flex flex-col justify-between gap-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10.5px] font-bold text-accent-text tracking-wider">
                            {tile.metric}
                          </span>
                          <TileIcon icon={tile.icon} />
                        </div>
                        <div className="font-semibold text-[13px] text-ink leading-tight">
                          {tile.title}
                        </div>
                        <div className="text-[11.5px] text-ink-muted leading-snug">
                          {tile.caption}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Compact Tech Chips */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {exp.stack.map((tech) => (
                      <span key={tech} className="badge badge-muted">
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
