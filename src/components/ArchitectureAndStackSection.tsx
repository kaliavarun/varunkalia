import { useState } from 'react';
import { Award, Layers, Terminal } from 'lucide-react';
import { ARCHITECTURE_LAYERS, SKILL_DOMAINS } from '../data/profile';
import {
  ScrollReveal,
  ScrollSectionHeader,
  SegmentedSkillMeter,
} from './ScrollMotion';

export function ArchitectureAndStackSection() {
  const [activeLayerId, setActiveLayerId] = useState<string>(
    ARCHITECTURE_LAYERS[1].id
  );

  const activeLayer =
    ARCHITECTURE_LAYERS.find((l) => l.id === activeLayerId) ??
    ARCHITECTURE_LAYERS[1];

  return (
    <section id="skills" className="py-12">
      <ScrollSectionHeader
        index="03"
        eyebrow="CAPABILITIES & FULL-STACK ARCHITECTURE"
        title="Technical Stack & Proficiency Matrix"
        rightSlot={
          <span className="badge badge-success">
            <Award size={11} />
            <span>CKAD CERTIFIED</span>
          </span>
        }
      />

      {/* Interactive 4-Tier Stack Blueprint */}
      <ScrollReveal direction="up" distance={28} className="mb-6">
        <div className="card p-5">
          <div className="card-title">
            <span className="flex items-center gap-2">
              <Layers size={14} className="text-accent-text" />
              <span>Interactive Architecture Stack — Select a Layer</span>
            </span>
            <span className="font-mono text-[11px] text-ink-muted">4 PRODUCTION TIERS</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* Left 5 Cols — Clickable Architectural Strata */}
            <div className="lg:col-span-5 flex flex-col gap-2">
              {ARCHITECTURE_LAYERS.map((layer) => {
                const selected = layer.id === activeLayer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveLayerId(layer.id)}
                    className={`text-left p-3 rounded-sm border cursor-pointer flex items-center justify-between gap-3 ${
                      selected
                        ? 'bg-accent-soft border-accent border-l-[3px]'
                        : 'bg-subtle border-edge hover:bg-hover'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] font-bold text-accent-text">
                        {layer.shortCode}
                      </div>
                      <div className="text-[13px] font-bold text-ink truncate">
                        {layer.label}
                      </div>
                    </div>
                    <span className="badge badge-muted shrink-0">
                      {layer.nodes.length} tools
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right 7 Cols — Visual Inspector */}
            <div className="lg:col-span-7 sub-panel p-4 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-edge">
                  <div className="flex items-center gap-2">
                    <Terminal size={14} className="text-accent-text" />
                    <span className="font-bold text-[15px] text-ink">
                      {activeLayer.label}
                    </span>
                  </div>
                  <span className="badge badge-info">{activeLayer.code}</span>
                </div>

                <p className="text-[13px] text-ink-secondary m-0 mb-4">
                  {activeLayer.tagline}
                </p>

                {/* Visual Technology Node Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {activeLayer.nodes.map((node) => (
                    <div
                      key={node}
                      className="bg-card border border-edge rounded-sm px-3 py-2 font-mono text-[11.5px] font-semibold text-ink flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 bg-accent inline-block shrink-0" />
                      <span className="truncate">{node}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom 2-Tile Spec Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-edge">
                {activeLayer.metrics.map((m) => (
                  <div
                    key={m.k}
                    className="bg-card border border-edge rounded-sm px-3 py-2 flex items-center justify-between gap-2"
                  >
                    <span className="font-mono text-[10.5px] uppercase text-ink-muted">
                      {m.k}
                    </span>
                    <span className="font-mono text-[11.5px] font-bold text-ink">
                      {m.v}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* 2x2 Visual Skill Bento Grid with Reversible Segmented Meters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SKILL_DOMAINS.map((domain, idx) => (
          <ScrollReveal
            key={domain.id}
            direction={idx % 2 === 0 ? 'left' : 'right'}
            distance={24}
            disableTopExit
          >
            <div className="card p-5 h-full">
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-edge-subtle">
                <div>
                  <div className="flex items-center gap-2">
                    <code className="text-[11px] font-bold">DOM-{domain.code}</code>
                    <h3 className="text-[15px] font-bold text-ink m-0">
                      {domain.title}
                    </h3>
                  </div>
                  <div className="font-mono text-[11px] text-ink-muted mt-0.5">
                    {domain.subtitle}
                  </div>
                </div>
              </div>

              <div className="divide-y divide-edge-subtle">
                {domain.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="py-2 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`badge ${
                          skill.tier === 'CORE'
                            ? 'badge-info'
                            : skill.tier === 'PROD'
                            ? 'badge-muted'
                            : 'badge-purple'
                        }`}
                      >
                        {skill.tier}
                      </span>
                      <span className="text-[13px] font-medium text-ink truncate">
                        {skill.name}
                      </span>
                    </div>

                    <SegmentedSkillMeter activeBlocks={skill.blocks} />
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
