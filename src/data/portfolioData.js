/**
 * Centralized portfolio content.
 * Edit these fields to personalize your portfolio without touching UI components.
 */

export const PROFILE = {
  name: "Alex Rivera",
  monogram: "A.R.",
  edition: "ISSUE NO. 04 — 2026",
  role: "Senior Full-Stack Engineer & Creative Technologist",
  tagline: "Crafting digital products with engineering rigor and editorial soul.",
  location: "San Francisco, CA",
  timezone: "America/Los_Angeles",
  availability: "Open for select projects & senior roles",
  email: "alex.rivera@example.dev",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  x: "https://x.com",
  bioLead:
    "I bridge expressive interface craft with resilient backend systems. Over the past 6 years, I've architected design systems, low-latency APIs, and developer tooling used by millions.",
  stats: [
    { label: "Years Shipping", value: "06+" },
    { label: "Products Launched", value: "24" },
    { label: "Test Coverage Avg", value: "96%" },
    { label: "Open Source Stars", value: "3.4k" },
  ],
};

export const MARQUEE_ITEMS = [
  "FULL-STACK ARCHITECTURE",
  "DESIGN SYSTEMS",
  "CREATIVE FRONTEND",
  "API & TESTING INFRASTRUCTURE",
  "WEBGL & MICRO-INTERACTIONS",
  "ACCESSIBLE INTERFACES",
];

export const CATEGORIES = ["All", "Full-Stack", "Frontend / UI", "Developer Tools"];

export const PROJECTS = [
  {
    id: "chronicle-studio",
    index: "01",
    title: "Chronicle Studio",
    subtitle: "Multiplayer Editorial Publishing Engine",
    category: "Full-Stack",
    year: "2026",
    accent: "#FF4D29",
    accentInk: "#FFFFFF",
    motif: "grid-waves",
    summary:
      "A real-time collaborative publishing platform built with CRDT conflict resolution, edge caching, and a typographic layout inspector.",
    impact: "42% faster editorial turnaround across 180+ newsrooms",
    metrics: [
      { label: "Sync Latency", value: "< 18ms" },
      { label: "Concurrent Editors", value: "500+" },
      { label: "Lighthouse Score", value: "99/100" },
    ],
    stack: ["React 19", "TypeScript", "Yjs CRDT", "Node.js", "PostgreSQL", "Tailwind"],
    highlights: [
      "Engineered a custom ProseMirror + Yjs sync layer supporting offline edits and deterministic conflict resolution.",
      "Built an interactive typography scale previewer allowing editors to tune fluid clamp() grids visually.",
      "Implemented end-to-end API contract verification with Supertest and automated visual regression gates.",
    ],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    id: "pulse-spec",
    index: "02",
    title: "PulseSpec",
    subtitle: "Zero-Config API Contract & Load Verifier",
    category: "Developer Tools",
    year: "2025",
    accent: "#2342FF",
    accentInk: "#FFFFFF",
    motif: "radar-rings",
    summary:
      "CLI and visual dashboard that transforms Express & OpenAPI routes into deterministic integration test suites with live flamegraphs.",
    impact: "Adopted by 1,200+ backend teams to catch schema drift early",
    metrics: [
      { label: "Suite Generation", value: "0.4s" },
      { label: "Weekly Downloads", value: "18.5k" },
      { label: "False Positives", value: "< 0.2%" },
    ],
    stack: ["Node.js", "Supertest", "Express", "Vite", "WebSockets", "SQLite"],
    highlights: [
      "Static AST route scanner automatically discovers Express middlewares, auth guards, and payload schemas.",
      "Streams live assertion telemetry over WebSockets into a high-contrast editorial inspector UI.",
      "Ships as a zero-dependency core runtime with pluggable reporters for GitHub Actions and GitLab CI.",
    ],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    id: "kinetik-ui",
    index: "03",
    title: "Kinetik Type System",
    subtitle: "Variable Font & Motion Token Workbench",
    category: "Frontend / UI",
    year: "2025",
    accent: "#D9FF3F",
    accentInk: "#141413",
    motif: "kinetic-blocks",
    summary:
      "Interactive design-token studio for authoring fluid typographic hierarchies, spring physics curves, and WCAG AAA contrast pairs.",
    impact: "Cut design-to-code token handoff from 3 days to 20 minutes",
    metrics: [
      { label: "Token Formats", value: "6" },
      { label: "WCAG Checks", value: "Real-time" },
      { label: "Bundle Overhead", value: "4.2 kB" },
    ],
    stack: ["React", "Tailwind CSS", "CSS Houdini", "AST Export", "Vitest"],
    highlights: [
      "Generates ready-to-paste Tailwind v4 @theme blocks, CSS custom properties, and Figma Variables JSON.",
      "Real-time optical size and weight axis scrubbing powered by Variable Font interpolation.",
      "Built-in APCA and WCAG 2.2 contrast matrix that highlights inaccessible foreground/background pairs.",
    ],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    id: "meridian-ledger",
    index: "04",
    title: "Meridian Ledger",
    subtitle: "High-Throughput Treasury & Settlement Console",
    category: "Full-Stack",
    year: "2024",
    accent: "#141413",
    accentInk: "#D9FF3F",
    motif: "ledger-lines",
    summary:
      "Double-entry financial reconciliation engine and operator workbench handling multi-currency payouts with cryptographic audit trails.",
    impact: "$140M+ monthly volume reconciled with zero ledger discrepancies",
    metrics: [
      { label: "Throughput", value: "4,800 tx/s" },
      { label: "Uptime SLA", value: "99.99%" },
      { label: "Audit Trace", value: "Immutable" },
    ],
    stack: ["TypeScript", "Go", "PostgreSQL", "Redis Streams", "React", "Docker"],
    highlights: [
      "Designed idempotent webhook ingestion pipelines with exponential backoff and dead-letter replay UI.",
      "Created keyboard-first command palette and dense tabular views for rapid financial operations.",
      "Authored comprehensive chaos & integration test harnesses simulating network partitions.",
    ],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
];

export const CAPABILITIES = [
  {
    code: "01 / FRONTEND CRAFT",
    title: "Interfaces & Design Systems",
    description:
      "Expressive, accessible UI engineering with obsessive attention to typography, spacing, motion physics, and core web vitals.",
    items: ["React 19 / Next.js", "TypeScript", "Tailwind CSS v4", "Editorial Grid Systems", "Framer Motion & CSS"],
    accent: "hover:border-[#FF4D29]",
    badgeBg: "bg-[#FF4D29] text-white",
  },
  {
    code: "02 / SYSTEMS & APIs",
    title: "Backend Architecture",
    description:
      "Predictable, well-tested services designed for high throughput, clean observability, and zero-downtime deployments.",
    items: ["Node.js & Express", "PostgreSQL & Redis", "REST & GraphQL", "Event-Driven Queues", "Edge Workers"],
    accent: "hover:border-[#2342FF]",
    badgeBg: "bg-[#2342FF] text-white",
  },
  {
    code: "03 / QUALITY & DX",
    title: "Testing & Developer Tooling",
    description:
      "Automated confidence layers that let teams ship multiple times a day without regressions or brittle test suites.",
    items: ["Supertest & Jest / Vitest", "Playwright E2E", "CI/CD Pipelines", "CLI Authoring", "Observability"],
    accent: "hover:border-[#141413]",
    badgeBg: "bg-[#D9FF3F] text-[#141413]",
  },
];

export const EXPERIENCE = [
  {
    period: "2024 — PRESENT",
    role: "Staff Frontend & Systems Engineer",
    company: "Forma Labs",
    location: "San Francisco",
    summary:
      "Leading core architecture for collaborative publishing tools, unblocking 40+ engineers with a unified design system and API testing framework.",
  },
  {
    period: "2022 — 2024",
    role: "Senior Full-Stack Engineer",
    company: "Northstar Financial",
    location: "Remote",
    summary:
      "Architected real-time settlement dashboards and Node.js ledger APIs processing $140M+ monthly volume with 99.99% availability.",
  },
  {
    period: "2020 — 2022",
    role: "Software Engineer",
    company: "Studio Vesper",
    location: "New York",
    summary:
      "Built bespoke interactive brand flagships, custom WebGL campaigns, and headless commerce storefronts for cultural and tech institutions.",
  },
];
