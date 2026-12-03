import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Activity, ArrowDownRight, Cpu, Layers } from 'lucide-react';
import { HERO_DATA } from '../data/profile';

interface TopologyNode {
  id: string;
  code: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  w: number;
  h: number;
  status: string;
}

const TOPOLOGY_NODES: TopologyNode[] = [
  {
    id: 'ui',
    code: 'EDGE',
    label: 'React & Typed UI',
    sub: 'SPA · Guided UX',
    x: 28,
    y: 24,
    w: 168,
    h: 52,
    status: 'React / TypeScript / Vue operator interfaces & REST ingress',
  },
  {
    id: 'api',
    code: 'GATEWAY',
    label: 'REST & SOA APIs',
    sub: 'Sync · TLS · Auth',
    x: 324,
    y: 24,
    w: 168,
    h: 52,
    status: 'Real-time front-to-back-office REST & SOA service contracts',
  },
  {
    id: 'spring',
    code: 'CORE ENGINE',
    label: 'Java & Spring Boot Core',
    sub: 'Multithreaded · Virtual Threads · Batch',
    x: 110,
    y: 112,
    w: 300,
    h: 58,
    status: '15+ yrs Java (8→25), Spring Boot, Spring Cloud & fault-tolerant engines',
  },
  {
    id: 'kafka',
    code: 'STREAM BUS',
    label: 'Apache Kafka & Global STP MQ',
    sub: 'Async Ingestion · Event Replay · 3-Hub Sync',
    x: 70,
    y: 204,
    w: 380,
    h: 48,
    status: 'High-throughput asynchronous pipelines & cross-hub trade synchronization',
  },
  {
    id: 'rdbms',
    code: 'RDBMS',
    label: 'Oracle & Postgres',
    sub: 'SQL Tuning · JPA',
    x: 24,
    y: 286,
    w: 146,
    h: 50,
    status: 'Complex core search queries, execution plan tuning & server pagination',
  },
  {
    id: 's3',
    code: 'OBJECT',
    label: 'S3 Archival Store',
    sub: 'Tx Fault-Tolerant',
    x: 187,
    y: 286,
    w: 146,
    h: 50,
    status: 'Transactional S3 document archival for API & GUI uploads',
  },
  {
    id: 'k8s',
    code: 'RUNTIME',
    label: 'Kubernetes (CKAD)',
    sub: 'Helm · Vault · CI/CD',
    x: 350,
    y: 286,
    w: 146,
    h: 50,
    status: 'Automated Docker, Jenkins, GitLab CI, Helm & Vault deployments on K8s',
  },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string>('spring');

  // Bidirectional scroll scrub across the Hero viewport
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 220, damping: 30 });

  const leftY = useTransform(smooth, [0, 1], [0, -48]);
  const leftOpacity = useTransform(smooth, [0, 0.78, 1], [1, 0.45, 0.12]);
  const rightY = useTransform(smooth, [0, 1], [0, 36]);
  const rightScale = useTransform(smooth, [0, 1], [1, 0.95]);
  const kpiY = useTransform(smooth, [0, 1], [0, -24]);
  const kpiOpacity = useTransform(smooth, [0, 0.85, 1], [1, 0.5, 0.15]);

  const activeNode =
    TOPOLOGY_NODES.find((n) => n.id === selectedNodeId) ?? TOPOLOGY_NODES[2];

  return (
    <section
      ref={sectionRef}
      id="overview"
      className="pt-8 sm:pt-12 pb-12 border-b border-edge"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mb-8">
        {/* Left 6 Cols — High-Contrast Visual Typography */}
        <motion.div style={{ y: leftY, opacity: leftOpacity }} className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="badge badge-info">
              <Cpu size={11} />
              <span>{HERO_DATA.badge}</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-ink leading-[1.08] m-0 mb-5">
            <span className="block">{HERO_DATA.headlineTop}</span>
            <span className="block text-accent-text">{HERO_DATA.headlineAccent}</span>
            <span className="block">{HERO_DATA.headlineBottom}</span>
          </h1>

          <p className="text-[15px] text-ink-secondary leading-relaxed max-w-xl m-0 mb-7">
            {HERO_DATA.subheadline}
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <a href="#work" className="btn btn-primary">
              <span>Explore Work</span>
              <ArrowDownRight size={14} />
            </a>
            <a href="#projects" className="btn">
              <Layers size={13} />
              <span>View Systems (6)</span>
            </a>
            <a href="#skills" className="btn">
              <span>Skill Matrix</span>
            </a>
          </div>
        </motion.div>

        {/* Right 6 Cols — Interactive Live System Topology Console */}
        <motion.div
          style={{ y: rightY, scale: rightScale }}
          className="lg:col-span-6 card p-4"
        >
          <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-edge-subtle">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-ink">
              <Activity size={13} className="text-accent-text" />
              <span>SYSTEM TOPOLOGY // CLICK ANY NODE</span>
            </div>
            <span className="badge badge-success">LIVE ARCH</span>
          </div>

          <div className="border border-edge rounded-sm bg-[var(--chart-bg)] p-2">
            <svg
              viewBox="0 0 520 356"
              className="w-full h-auto block select-none"
              role="img"
              aria-label="Interactive distributed system topology schematic"
            >
              <defs>
                <pattern id="heroGrid" width="18" height="18" patternUnits="userSpaceOnUse">
                  <path
                    d="M 18 0 L 0 0 0 18"
                    fill="none"
                    stroke="var(--chart-grid)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="520" height="356" fill="url(#heroGrid)" />

              {/* Orthogonal Architecture Bus Lines */}
              <g stroke="var(--border-strong)" strokeWidth="1.25" fill="none">
                <path d="M 112 76 L 112 94 L 220 94 L 220 112" />
                <path d="M 408 76 L 408 94 L 300 94 L 300 112" />
                <line x1="260" y1="170" x2="260" y2="204" />
                <path d="M 150 252 L 150 270 L 97 270 L 97 286" />
                <line x1="260" y1="252" x2="260" y2="286" />
                <path d="M 370 252 L 370 270 L 423 270 L 423 286" />
              </g>

              {/* Animated flat data pulses along pipelines */}
              <motion.rect
                width="6"
                height="6"
                fill="var(--accent)"
                animate={{ x: [109, 217], y: [82, 91] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
              />
              <motion.rect
                width="6"
                height="6"
                fill="var(--accent)"
                animate={{ x: [405, 297], y: [82, 91] }}
                transition={{ duration: 2.1, repeat: Infinity, ease: 'linear' }}
              />
              <motion.rect
                x="257"
                width="6"
                height="6"
                fill="var(--accent)"
                animate={{ y: [172, 198] }}
                transition={{ duration: 1.3, repeat: Infinity, ease: 'linear' }}
              />
              <motion.rect
                y="267"
                width="6"
                height="6"
                fill="var(--success)"
                animate={{ x: [97, 420] }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut',
                }}
              />

              {/* Topology Nodes */}
              {TOPOLOGY_NODES.map((node) => {
                const isSelected = node.id === activeNode.id;
                return (
                  <g
                    key={node.id}
                    onClick={() => setSelectedNodeId(node.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <rect
                      x={node.x}
                      y={node.y}
                      width={node.w}
                      height={node.h}
                      rx="2"
                      fill={isSelected ? 'var(--accent-soft)' : 'var(--bg-card)'}
                      stroke={isSelected ? 'var(--accent)' : 'var(--border-strong)'}
                      strokeWidth={isSelected ? '1.75' : '1'}
                    />
                    <rect
                      x={node.x}
                      y={node.y}
                      width="3"
                      height={node.h}
                      fill={isSelected ? 'var(--accent)' : 'var(--border-strong)'}
                    />
                    <text
                      x={node.x + 11}
                      y={node.y + 16}
                      fill={isSelected ? 'var(--accent-text)' : 'var(--text-muted)'}
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
                      fontSize="9"
                      fontWeight="700"
                    >
                      {node.code}
                    </text>
                    <text
                      x={node.x + 11}
                      y={node.y + 32}
                      fill="var(--text-primary)"
                      fontFamily="-apple-system, BlinkMacSystemFont, Inter, Segoe UI, sans-serif"
                      fontSize="11.5"
                      fontWeight="700"
                    >
                      {node.label}
                    </text>
                    <text
                      x={node.x + 11}
                      y={node.y + 45}
                      fill="var(--text-secondary)"
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
                      fontSize="9.5"
                    >
                      {node.sub}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Selected Node Status Strip */}
          <div className="sub-panel mt-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="font-mono text-[10.5px] font-bold text-accent-text uppercase mr-2">
                [{activeNode.code}]
              </span>
              <span className="text-[12px] text-ink-secondary">{activeNode.status}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Compact 4-Card KPI Strip */}
      <motion.div
        style={{ y: kpiY, opacity: kpiOpacity }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {HERO_DATA.kpis.map((kpi) => (
          <div key={kpi.label} className="kpi-card">
            <div className="kpi-label">{kpi.label}</div>
            <div className="kpi-value text-ink mb-0.5">{kpi.value}</div>
            <div className="font-mono text-[11px] text-ink-muted">{kpi.sub}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
