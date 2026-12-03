export type DomainCategory = 'All' | 'Banking & Markets' | 'Public Sector' | 'Platform';

export interface DeliverableTile {
  metric: string;
  title: string;
  caption: string;
  icon: 'search' | 'cpu' | 'git' | 'database' | 'shield' | 'globe' | 'zap' | 'layers';
}

export interface ExperienceItem {
  id: string;
  sectorOrg: string;
  role: string;
  period: string;
  tenure: string;
  domain: Exclude<DomainCategory, 'All'>;
  domainBadge: 'info' | 'purple' | 'success' | 'warning';
  current?: boolean;
  headline: string;
  deliverables: DeliverableTile[];
  stack: string[];
}

export type ProjectKind = 'All' | 'Enterprise System' | 'R&D Lab';
export type DiagramKind =
  | 'archival'
  | 'reporting'
  | 'cloud-migration'
  | 'tri-hub'
  | 'homelab'
  | 'ai-mcp';

export interface SystemProject {
  id: string;
  code: string;
  diagram: DiagramKind;
  title: string;
  kind: Exclude<ProjectKind, 'All'>;
  sector: string;
  tagline: string;
  metrics: { label: string; value: string }[];
  stack: string[];
}

export interface SkillItem {
  name: string;
  tier: 'CORE' | 'PROD' | 'LAB';
  blocks: 3 | 4 | 5;
}

export interface SkillDomain {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export interface ArchLayer {
  id: string;
  code: string;
  shortCode: string;
  label: string;
  tagline: string;
  nodes: string[];
  metrics: { k: string; v: string }[];
}

export const HERO_DATA = {
  brand: 'VK',
  badge: 'SENIOR FULL-STACK · DISTRIBUTED SYSTEMS · DEVOPS',
  headlineTop: 'Architecting resilient',
  headlineAccent: 'Java, Kafka & Kubernetes',
  headlineBottom: 'platforms at scale.',
  subheadline:
    '15+ years turning complex legacy monoliths into high-throughput event-driven backends, clean React consoles, and zero-touch cloud pipelines.',
  kpis: [
    { value: '15+ YRS', label: 'Production Engineering', sub: 'End-to-End SDLC' },
    { value: '5 SECTORS', label: 'Enterprise Domains', sub: 'Banking · Markets · Gov · Infra' },
    { value: '3 HUBS', label: 'Real-Time Global STP', sub: 'Cross-Region Sync' },
    { value: 'CKAD', label: 'Kubernetes Certified', sub: 'Cloud-Native Delivery' },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'tier1-bank',
    sectorOrg: 'Tier-1 European Commercial Bank',
    role: 'Senior Software Engineer & DevOps',
    period: '2022 — Present',
    tenure: '4+ yrs',
    domain: 'Banking & Markets',
    domainBadge: 'info',
    current: true,
    headline: 'Greenfield replacement of a 30-year core document archival, search & reporting platform.',
    deliverables: [
      {
        icon: 'search',
        metric: '30-YR CORE',
        title: 'High-Speed Search Rewrite',
        caption: 'Spring, Hibernate & tuned Oracle queries with multithreaded scaling.',
      },
      {
        icon: 'layers',
        metric: 'KAFKA + S3',
        title: 'Async Ingestion Engine',
        caption: 'Event-driven document import & transactional S3 object uploads.',
      },
      {
        icon: 'git',
        metric: 'CI/CD + K8S',
        title: 'Automated Cloud Pipelines',
        caption: 'Fault-tolerant reporting engine, React UX tours & K8s rollouts.',
      },
    ],
    stack: [
      'Java',
      'Spring Boot',
      'Hibernate',
      'Oracle',
      'Apache Kafka',
      'S3 Object Store',
      'React',
      'Docker',
      'Kubernetes',
      'Jenkins',
      'GitLab CI',
    ],
  },
  {
    id: 'federal-agency',
    sectorOrg: 'Federal Public Finance Agency',
    role: 'Senior Software Developer',
    period: '2019 — 2022',
    tenure: '2.7 yrs',
    domain: 'Public Sector',
    domainBadge: 'purple',
    headline: 'Cloud-native rewrite of national patrimonial registry systems onto Spring Boot & Tanzu.',
    deliverables: [
      {
        icon: 'cpu',
        metric: 'MONOLITH → µSVC',
        title: 'Legacy Java Migration',
        caption: 'Re-architected Core Java/iBATIS workflows to Spring Boot & JPA.',
      },
      {
        icon: 'shield',
        metric: 'TANZU + VAULT',
        title: 'Zero-Secret GitOps',
        caption: 'Helm + GitLab CI pipelines with Spring Cloud & HashiCorp Vault.',
      },
      {
        icon: 'database',
        metric: 'PAGINATED SQL',
        title: 'Fast Search Console',
        caption: 'Server-side SQL pagination integrated with a reactive Vue.js UI.',
      },
    ],
    stack: [
      'Spring Boot',
      'Spring Cloud',
      'Hibernate',
      'SQL',
      'Vue.js',
      'VMware Tanzu',
      'Helm',
      'GitLab CI/CD',
      'HashiCorp Vault',
    ],
  },
  {
    id: 'intl-bank',
    sectorOrg: 'International Retail & Wholesale Bank',
    role: 'Software Developer',
    period: '2018 — 2019',
    tenure: '1.2 yrs',
    domain: 'Banking & Markets',
    domainBadge: 'info',
    headline: 'Real-time front-to-back-office trade integration services & instrument migrations.',
    deliverables: [
      {
        icon: 'zap',
        metric: 'REAL-TIME SOA',
        title: 'Trade Data Exchange',
        caption: 'Spring Boot REST services bridging front, middle & back office.',
      },
      {
        icon: 'database',
        metric: 'MM → FUTURES',
        title: 'Instrument Migration',
        caption: 'Deterministic SQL & shell pipelines migrating market instruments.',
      },
    ],
    stack: ['Java', 'Spring Boot', 'REST APIs', 'SOA', 'SQL', 'Shell'],
  },
  {
    id: 'global-cib',
    sectorOrg: 'Global Corporate & Investment Bank',
    role: 'Software Developer',
    period: '2015 — 2018',
    tenure: '3.6 yrs',
    domain: 'Banking & Markets',
    domainBadge: 'info',
    headline: 'Straight-Through Processing (STP) & real-time counterparty sync across 3 global hubs.',
    deliverables: [
      {
        icon: 'globe',
        metric: '3 GLOBAL HUBS',
        title: 'Cross-Region STP Sync',
        caption: 'Real-time counterparty data synchronization across trading centers.',
      },
      {
        icon: 'zap',
        metric: 'XML / XSLT',
        title: 'Trade Flow Refactoring',
        caption: 'Higher throughput money-market & futures trade transformations.',
      },
    ],
    stack: ['Java', 'STP Systems', 'XML / XSLT', 'TIBCO RV', 'WebSphere MQ', 'RDBMS'],
  },
  {
    id: 'middleware-vendor',
    sectorOrg: 'Enterprise Middleware Platform Vendor',
    role: 'Systems Engineer',
    period: '2011 — 2015',
    tenure: '3.4 yrs',
    domain: 'Platform',
    domainBadge: 'warning',
    headline: 'Core caching & authentication acceleration for an enterprise BPM application server.',
    deliverables: [
      {
        icon: 'shield',
        metric: 'LDAP CACHE',
        title: 'Fast Auth Layer',
        caption: 'Directory-server user caching accelerating platform sign-on.',
      },
      {
        icon: 'cpu',
        metric: 'BPM ENGINE',
        title: 'Process Pre-Caching',
        caption: 'In-memory process caching & web console feature upgrades.',
      },
    ],
    stack: ['Java', 'LDAP / Directory', 'In-Memory Caching', 'BPM Middleware', 'Web UI'],
  },
];

export const PROJECTS: SystemProject[] = [
  {
    id: 'archival-core',
    code: 'SYS-01',
    diagram: 'archival',
    title: 'Distributed Archival & Search Core',
    kind: 'Enterprise System',
    sector: 'Core Banking',
    tagline: 'Multithreaded search & async Kafka-to-S3 document ingestion replacing a 30-year core.',
    metrics: [
      { label: 'Legacy Replaced', value: '30-Yr Core' },
      { label: 'Ingestion', value: 'Kafka + S3' },
      { label: 'Concurrency', value: 'Multithreaded' },
    ],
    stack: ['Spring Boot', 'Oracle', 'Apache Kafka', 'S3 API', 'React', 'Kubernetes'],
  },
  {
    id: 'reporting-engine',
    code: 'SYS-02',
    diagram: 'reporting',
    title: 'Self-Healing Reporting Engine',
    kind: 'Enterprise System',
    sector: 'Enterprise Ops',
    tagline: 'Deterministic Java reporting pipeline with crash recovery & backdated replay.',
    metrics: [
      { label: 'Resilience', value: 'Auto-Recovery' },
      { label: 'Replay', value: 'Backdated' },
      { label: 'Delivery', value: 'K8s CI/CD' },
    ],
    stack: ['Java', 'Spring Batch', 'Multithreading', 'Oracle', 'Docker', 'Jenkins'],
  },
  {
    id: 'tanzu-modernization',
    code: 'SYS-03',
    diagram: 'cloud-migration',
    title: 'Cloud-Native Registry Rewrite',
    kind: 'Enterprise System',
    sector: 'Public Sector',
    tagline: 'iBATIS monolith decomposed into Vault-secured Spring Cloud services on Tanzu K8s.',
    metrics: [
      { label: 'Secrets', value: 'Vault Dynamic' },
      { label: 'Packaging', value: 'Helm Charts' },
      { label: 'Search UI', value: 'SQL + Vue' },
    ],
    stack: ['Spring Cloud', 'Hibernate', 'Vue.js', 'VMware Tanzu', 'Helm', 'Vault'],
  },
  {
    id: 'tri-hub-stp',
    code: 'SYS-04',
    diagram: 'tri-hub',
    title: 'Tri-Hub Counterparty STP',
    kind: 'Enterprise System',
    sector: 'Capital Markets',
    tagline: 'Low-latency trade & counterparty synchronization across three global trading hubs.',
    metrics: [
      { label: 'Topology', value: '3 Trading Hubs' },
      { label: 'Pipeline', value: 'Zero-Touch STP' },
      { label: 'Mapping', value: 'XML / XSLT' },
    ],
    stack: ['Java', 'Enterprise MQ', 'TIBCO', 'XML / XSLT', 'SQL'],
  },
  {
    id: 'homelab-k8s',
    code: 'LAB-01',
    diagram: 'homelab',
    title: 'Bare-Metal K8s & Local AI Cloud',
    kind: 'R&D Lab',
    sector: 'Self-Hosted Infra',
    tagline: 'Sovereign Kubernetes cluster running MetalLB, GitOps, Vault secrets & local vLLM inference.',
    metrics: [
      { label: 'Networking', value: 'MetalLB + TLS' },
      { label: 'AI Serving', value: 'vLLM & Ollama' },
      { label: 'Ops Posture', value: 'Declarative IaC' },
    ],
    stack: ['Kubernetes', 'Docker', 'MetalLB', 'Terraform', 'Ansible', 'Vault', 'vLLM'],
  },
  {
    id: 'java25-mcp-ai',
    code: 'LAB-02',
    diagram: 'ai-mcp',
    title: 'Java 25 MCP & Safe-SQL AI Agent',
    kind: 'R&D Lab',
    sector: 'Applied AI',
    tagline: 'Spring AI Model Context Protocol server & virtual-thread natural-language SQL analytics.',
    metrics: [
      { label: 'Runtime', value: 'Java 25 VThreads' },
      { label: 'Protocol', value: 'MCP HTTP/STDIO' },
      { label: 'Visuals', value: 'React 19 + Grid' },
    ],
    stack: ['Java 25', 'Spring Boot 3.5', 'Spring AI', 'MCP', 'LangChain4j', 'React 19', 'TypeScript'],
  },
];

export const ARCHITECTURE_LAYERS: ArchLayer[] = [
  {
    id: 'ui-edge',
    code: 'TIER 01',
    shortCode: 'L1 · EDGE & UI',
    label: 'Reactive Consoles & API Gateways',
    tagline: 'Typed operator interfaces, guided flows & TLS ingress routing.',
    nodes: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vue.js', 'REST Gateways', 'Ingress TLS'],
    metrics: [
      { k: 'Pattern', v: 'Typed SPA + Paginated Grids' },
      { k: 'Ingress', v: 'API + GUI Upload Channels' },
    ],
  },
  {
    id: 'service-core',
    code: 'TIER 02',
    shortCode: 'L2 · JAVA CORE',
    label: 'Spring Boot & Concurrent Execution',
    tagline: 'Stateless services, virtual/platform thread pools & self-healing batch engines.',
    nodes: ['Java 8–25', 'Spring Boot', 'Spring Cloud', 'Spring Batch', 'Multithreading', 'Spring AI'],
    metrics: [
      { k: 'Design', v: 'DDD · TDD · Idempotent Retry' },
      { k: 'Scale', v: 'Concurrent Worker Pools' },
    ],
  },
  {
    id: 'data-stream',
    code: 'TIER 03',
    shortCode: 'L3 · DATA & BUS',
    label: 'Event Streaming, RDBMS & Object Store',
    tagline: 'Async Kafka topics, tuned SQL execution plans & transactional S3 storage.',
    nodes: ['Apache Kafka', 'Oracle', 'PostgreSQL', 'Db2', 'Hibernate / JPA', 'S3 Object Store', 'MQ'],
    metrics: [
      { k: 'Messaging', v: 'Async Kafka & Global STP MQ' },
      { k: 'Storage', v: 'Tuned RDBMS + S3 Blobs' },
    ],
  },
  {
    id: 'cloud-ops',
    code: 'TIER 04',
    shortCode: 'L4 · K8S & CI/CD',
    label: 'Kubernetes, Vault & Automated Delivery',
    tagline: 'Declarative Helm/Argo rollouts, dynamic secrets & security-gated pipelines.',
    nodes: ['Kubernetes (CKAD)', 'Tanzu', 'Docker', 'Helm', 'Argo CD', 'GitLab CI', 'Jenkins', 'Vault'],
    metrics: [
      { k: 'Credential', v: 'CKAD Certified' },
      { k: 'Security', v: 'Vault + SonarQube Gates' },
    ],
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'backend',
    code: '01',
    title: 'Backend & Distributed Core',
    subtitle: 'Java, Spring & Concurrency',
    skills: [
      { name: 'Java (8 → 25)', tier: 'CORE', blocks: 5 },
      { name: 'Spring Boot & Spring Cloud', tier: 'CORE', blocks: 5 },
      { name: 'Hibernate / Spring Data JPA', tier: 'CORE', blocks: 5 },
      { name: 'Multithreading & Virtual Threads', tier: 'CORE', blocks: 5 },
      { name: 'Microservices & SOA Integration', tier: 'CORE', blocks: 5 },
      { name: 'Spring Batch & Fault Recovery', tier: 'PROD', blocks: 4 },
    ],
  },
  {
    id: 'data',
    code: '02',
    title: 'Streaming, RDBMS & Storage',
    subtitle: 'Events, SQL Tuning & S3',
    skills: [
      { name: 'Oracle & PostgreSQL Tuning', tier: 'CORE', blocks: 5 },
      { name: 'Apache Kafka Event Pipelines', tier: 'CORE', blocks: 5 },
      { name: 'S3 Object Storage Clients', tier: 'PROD', blocks: 4 },
      { name: 'TIBCO RV / WebSphere MQ', tier: 'PROD', blocks: 4 },
      { name: 'Db2 LUW & Flyway Migrations', tier: 'PROD', blocks: 4 },
      { name: 'XML / XSLT Canonical STP', tier: 'PROD', blocks: 4 },
    ],
  },
  {
    id: 'platform',
    code: '03',
    title: 'Kubernetes, Cloud & CI/CD',
    subtitle: 'CKAD · Containers & GitOps',
    skills: [
      { name: 'Kubernetes (CKAD) & Tanzu', tier: 'CORE', blocks: 5 },
      { name: 'Docker & Helm Packaging', tier: 'CORE', blocks: 5 },
      { name: 'GitLab CI/CD & Jenkins', tier: 'CORE', blocks: 5 },
      { name: 'HashiCorp Vault Secrets', tier: 'PROD', blocks: 4 },
      { name: 'Argo CD, Terraform & Ansible', tier: 'LAB', blocks: 4 },
      { name: 'SonarQube, Harbor & Linux', tier: 'PROD', blocks: 4 },
    ],
  },
  {
    id: 'frontend-ai',
    code: '04',
    title: 'Frontend & Applied AI',
    subtitle: 'Typed Web UIs & LLM Tooling',
    skills: [
      { name: 'React & TypeScript', tier: 'CORE', blocks: 4 },
      { name: 'Tailwind CSS & Precision UI', tier: 'PROD', blocks: 4 },
      { name: 'Vue.js Operator Consoles', tier: 'PROD', blocks: 4 },
      { name: 'Spring AI & MCP Servers', tier: 'LAB', blocks: 4 },
      { name: 'LangChain4j / Vector RAG', tier: 'LAB', blocks: 4 },
      { name: 'vLLM & Ollama Local Inference', tier: 'LAB', blocks: 4 },
    ],
  },
];
