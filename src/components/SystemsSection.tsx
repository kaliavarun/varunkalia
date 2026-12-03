import { useState } from 'react';
import { Cpu, Server } from 'lucide-react';
import {
  PROJECTS,
  type DiagramKind,
  type ProjectKind,
} from '../data/profile';
import { ScrollReveal, ScrollSectionHeader } from './ScrollMotion';

const PROJECT_FILTERS: ProjectKind[] = ['All', 'Enterprise System', 'R&D Lab'];

function ProjectSchematic({ kind }: { kind: DiagramKind }) {
  const nodesByKind: Record<
    DiagramKind,
    { boxes: { x: number; y: number; w: number; label: string; accent?: boolean }[]; tag: string }
  > = {
    archival: {
      tag: 'ASYNC INGEST + MULTITHREADED SEARCH',
      boxes: [
        { x: 14, y: 30, w: 74, label: 'API / UI' },
        { x: 106, y: 30, w: 68, label: 'KAFKA', accent: true },
        { x: 192, y: 30, w: 78, label: 'SPRING MT', accent: true },
        { x: 288, y: 16, w: 58, label: 'ORACLE' },
        { x: 288, y: 46, w: 58, label: 'S3 API' },
      ],
    },
    reporting: {
      tag: 'CHECKPOINTED CRASH RECOVERY',
      boxes: [
        { x: 14, y: 30, w: 72, label: 'TRIGGER' },
        { x: 104, y: 30, w: 82, label: 'CHECKPOINT', accent: true },
        { x: 204, y: 30, w: 72, label: 'REPLAY', accent: true },
        { x: 294, y: 30, w: 52, label: 'REPORT' },
      ],
    },
    'cloud-migration': {
      tag: 'MONOLITH TO CLOUD-NATIVE GITOPS',
      boxes: [
        { x: 14, y: 30, w: 76, label: 'LEGACY' },
        { x: 108, y: 30, w: 80, label: 'SPRING µS', accent: true },
        { x: 206, y: 30, w: 62, label: 'VAULT', accent: true },
        { x: 286, y: 30, w: 60, label: 'TANZU' },
      ],
    },
    'tri-hub': {
      tag: 'CROSS-REGION REAL-TIME STP',
      boxes: [
        { x: 16, y: 16, w: 74, label: 'HUB 01' },
        { x: 16, y: 46, w: 74, label: 'HUB 02' },
        { x: 118, y: 30, w: 112, label: 'STP / XSLT BUS', accent: true },
        { x: 258, y: 30, w: 86, label: 'HUB 03 SYNC' },
      ],
    },
    homelab: {
      tag: 'BARE-METAL K8S + LOCAL LLM CLOUD',
      boxes: [
        { x: 14, y: 30, w: 74, label: 'METALLB' },
        { x: 106, y: 30, w: 78, label: 'K8S NODES', accent: true },
        { x: 202, y: 16, w: 68, label: 'vLLM / AI', accent: true },
        { x: 202, y: 46, w: 68, label: 'VAULT' },
        { x: 288, y: 30, w: 58, label: 'GITOPS' },
      ],
    },
    'ai-mcp': {
      tag: 'JAVA 25 VIRTUAL THREADS + MCP',
      boxes: [
        { x: 14, y: 30, w: 72, label: 'NL QUERY' },
        { x: 104, y: 30, w: 78, label: 'MCP / AI', accent: true },
        { x: 200, y: 30, w: 76, label: 'SAFE SQL', accent: true },
        { x: 294, y: 30, w: 52, label: 'CHARTS' },
      ],
    },
  };

  const spec = nodesByKind[kind];

  return (
    <div className="border border-edge rounded-sm bg-[var(--chart-bg)] p-2 mb-3.5">
      <svg
        viewBox="0 0 360 76"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={spec.tag}
      >
        <defs>
          <pattern
            id={`grid-${kind}`}
            width="14"
            height="14"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 14 0 L 0 0 0 14"
              fill="none"
              stroke="var(--chart-grid)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="360" height="76" fill={`url(#grid-${kind})`} />

        {/* Horizontal Spine */}
        <line
          x1="20"
          y1="42"
          x2="340"
          y2="42"
          stroke="var(--chart-divider)"
          strokeWidth="1.25"
          strokeDasharray="3 2"
        />

        {spec.boxes.map((box) => (
          <g key={`${box.label}-${box.x}-${box.y}`}>
            <rect
              x={box.x}
              y={box.y}
              width={box.w}
              height="24"
              rx="2"
              fill={box.accent ? 'var(--accent-soft)' : 'var(--bg-card)'}
              stroke={box.accent ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth={box.accent ? '1.4' : '1'}
            />
            <text
              x={box.x + box.w / 2}
              y={box.y + 15.5}
              textAnchor="middle"
              fill={box.accent ? 'var(--accent-text)' : 'var(--text-primary)'}
              fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
              fontSize="8.5"
              fontWeight="700"
            >
              {box.label}
            </text>
          </g>
        ))}
      </svg>
      <div className="font-mono text-[9.5px] uppercase tracking-wider text-ink-muted pt-1.5 mt-1 border-t border-edge-subtle flex items-center justify-between">
        <span>{spec.tag}</span>
        <span className="text-accent-text font-semibold">BLUEPRINT</span>
      </div>
    </div>
  );
}

export function SystemsSection() {
  const [selectedKind, setSelectedKind] = useState<ProjectKind>('All');

  const filtered =
    selectedKind === 'All'
      ? PROJECTS
      : PROJECTS.filter((item) => item.kind === selectedKind);

  return (
    <section id="projects" className="py-12 border-b border-edge">
      <ScrollSectionHeader
        index="02"
        eyebrow="ARCHITECTURE & LAB SHOWCASE"
        title="Systems & Engineering Projects"
        rightSlot={
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter projects"
          >
            {PROJECT_FILTERS.map((kind) => {
              const active = selectedKind === kind;
              return (
                <button
                  key={kind}
                  type="button"
                  onClick={() => setSelectedKind(kind)}
                  className={`btn btn-sm ${active ? 'btn-primary' : ''}`}
                >
                  {kind}
                </button>
              );
            })}
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item, idx) => {
          const isLab = item.kind === 'R&D Lab';
          const direction = idx % 3 === 0 ? 'left' : idx % 3 === 2 ? 'right' : 'up';
          return (
            <ScrollReveal key={item.id} direction={direction} distance={26}>
              <article className="card p-4 h-full flex flex-col justify-between">
                <div>
                  {/* Card Top Bar */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1.5">
                      <code className="text-[10.5px] font-bold">{item.code}</code>
                      <span className={`badge ${isLab ? 'badge-purple' : 'badge-info'}`}>
                        {isLab ? <Cpu size={10} /> : <Server size={10} />}
                        <span>{item.kind}</span>
                      </span>
                    </div>
                    <span className="font-mono text-[10.5px] text-ink-muted">
                      {item.sector}
                    </span>
                  </div>

                  {/* Visual SVG Architecture Blueprint */}
                  <ProjectSchematic kind={item.diagram} />

                  {/* Concise Title & 1-Line Tagline */}
                  <h3 className="text-[15.5px] font-bold text-ink m-0 mb-1.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[12.5px] text-ink-secondary leading-snug m-0 mb-3.5">
                    {item.tagline}
                  </p>
                </div>

                <div>
                  {/* 3-Column Visual Metric Strip */}
                  <div className="grid grid-cols-3 gap-1.5 mb-3">
                    {item.metrics.map((m) => (
                      <div key={m.label} className="sub-panel px-2 py-1.5">
                        <div className="font-mono text-[9.5px] uppercase text-ink-muted truncate">
                          {m.label}
                        </div>
                        <div className="font-mono text-[11px] font-bold text-ink truncate tabular-nums">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Stack Badges */}
                  <div className="pt-2.5 border-t border-edge-subtle flex flex-wrap gap-1">
                    {item.stack.map((tech) => (
                      <span key={tech} className="badge badge-muted">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
