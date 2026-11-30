import type { ProjectItem } from '@/features/projects/types/projects';

export const FEATURED_PROJECTS: readonly ProjectItem[] = [
  {
    name: 'Water Movement Operations Platform',
    description:
      'Multi-tenant water operations platform for a UK environmental services company. A driver mobile app records tanker collections and discharges, and an office dashboard tracks them against collection and discharge sites, catchment zones, and IoT SmartTip meter telemetry.',
    impact:
      'Office staff resolve flagged movements (missing collections, out-of-site loads, volume discrepancies) in a single drawer, with every decision kept in an audit trail and access enforced by eight roles from API to row-level security. A performance pass cut repeat page loads from about 1.4 s to 30 ms.',
    stack: [
      'Next.js',
      'TypeScript',
      'Hono',
      'Supabase',
      'PostgreSQL',
      'PostGIS',
      'TanStack Query',
      'Zod',
      'Tailwind CSS',
    ],
    galleries: [
      {
        src: '/images/gle-water-movement-platform/dashboard.webp',
        alt: 'Operations dashboard summarising water movements, volumes and items needing attention.',
        priority: true,
      },
      {
        src: '/images/gle-water-movement-platform/water-movement-list.webp',
        alt: 'Water movement list showing collection and discharge activity across sites.',
      },
      {
        src: '/images/gle-water-movement-platform/movement-detail-drawer.webp',
        alt: 'Movement detail drawer with a journey map from collection to discharge site.',
      },
      {
        src: '/images/gle-water-movement-platform/resolve-flags-drawer.webp',
        alt: 'Resolve panel for flagged movements with link, accept and create-site actions.',
      },
      {
        src: '/images/gle-water-movement-platform/sites-and-zones.webp',
        alt: 'Sites and zones map of collection and discharge sites with catchment zones.',
      },
    ],
  },
  {
    name: 'Rolio Recruitment ATS',
    description:
      'Recruitment ATS handling job postings, candidate pipelines, and multi-company workspaces with company-scoped role checks for owners, recruiters, and viewers.',
    impact:
      'Let recruiters manage talent across multiple organizations from a single workspace with company-scoped access controls baked into every query.',
    stack: [
      'Next.js',
      'TypeScript',
      'Supabase',
      'Chakra UI',
      'TanStack Query',
      'React Hook Form',
      'Zod',
    ],
    galleries: [
      {
        src: '/images/rolio/kanban-board.webp',
        alt: 'Candidate kanban board organizing applicants across pipeline stages.',
        priority: true,
      },
      {
        src: '/images/rolio/candidate-overview.webp',
        alt: 'Single candidate overview showing application detail and pipeline status.',
      },
      {
        src: '/images/rolio/candidate-table.webp',
        alt: 'Candidates table listing applicants with status, role, and last activity.',
      },
      {
        src: '/images/rolio/create-reorder-custom-view.webp',
        alt: 'Interface for creating and reordering custom candidate views per team.',
      },
    ],
  },
  {
    name: 'Mind ID Project Portfolio Platform',
    description:
      'Enterprise project portfolio platform for the Indonesian mining sector, unifying portfolio dashboards, risk tracking, and workflow approvals across operating teams.',
    impact:
      'Centralized project planning, baseline-versus-performance reporting, and approvals for executives with role-aware access throughout.',
    stack: [
      'NestJS',
      'TypeScript',
      'TypeORM',
      'PostgreSQL',
      'Redis',
      'BullMQ',
      'Auth0',
      'MinIO',
      'Docker',
    ],
    galleries: [
      {
        src: '/images/p3mo-mind-id/dashboard.webp',
        alt: 'Top-level portfolio dashboard summarizing project performance across the organization.',
        priority: true,
      },
      {
        src: '/images/p3mo-mind-id/project-list.webp',
        alt: 'Project listing across business modules with status indicators and quick filters.',
      },
      {
        src: '/images/p3mo-mind-id/project-dashboard.webp',
        alt: 'Single project dashboard showing scope, schedule, and approval history.',
      },
      {
        src: '/images/p3mo-mind-id/performance-deviation.webp',
        alt: 'Performance deviation report comparing project baselines against live progress.',
      },
    ],
  },
  {
    name: 'Autogate SEZ Gresik',
    description:
      'Gate automation platform orchestrating cargo entry, customs validation, and QR-based access control across the JIIPE port.',
    impact:
      'Improved throughput for security checkpoints while meeting customs compliance requirements.',
    stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'Redis', 'BullMQ', 'Docker'],
    galleries: [
      {
        src: '/images/autogate-sez-gresik/auth/login.webp',
        alt: 'Autogate SEZ Gresik login screen for gate officers with credential inputs.',
        priority: true,
      },
      {
        src: '/images/autogate-sez-gresik/live-activity.webp',
        alt: 'Live activity feed showing real-time gate scans and vehicle movements across the port.',
      },
      {
        src: '/images/autogate-sez-gresik/ticket-access.webp',
        alt: 'QR ticket access interface for gate officers validating vehicle entry.',
      },
      {
        src: '/images/autogate-sez-gresik/gate-management.webp',
        alt: 'Gate management console for configuring access rules and monitoring activity.',
      },
    ],
  },
  {
    name: 'Project Monitoring System',
    description:
      'Budget oversight platform pairing React dashboards with Golang services to track entertainment initiatives end-to-end.',
    impact:
      'Supplied real-time visibility for finance leads by automating daily progress recalculations and spend alerts.',
    stack: ['React', 'Ant Design', 'Golang', 'GORM', 'PostgreSQL', 'Redis', 'BullMQ', 'Docker'],
    galleries: [
      {
        src: '/images/project-monitoring-system/entertainment-budget/list-3.webp',
        alt: 'Entertainment budget dashboard listing project requests with approval status indicators.',
        priority: true,
      },
      {
        src: '/images/project-monitoring-system/entertainment-budget/create-2.webp',
        alt: 'Interface for creating a new entertainment budget request.',
      },
      {
        src: '/images/project-monitoring-system/entertainment-budget/update.webp',
        alt: 'Form to update entertainment budget allocations across departments.',
      },
      {
        src: '/images/project-monitoring-system/entertainment-budget/delete.webp',
        alt: 'Confirmation dialog for deleting an entertainment budget request.',
      },
      {
        src: '/images/project-monitoring-system/entertainment-budget/approve.webp',
        alt: 'Modal to approve entertainment budget requests',
      },
      {
        src: '/images/project-monitoring-system/entertainment-budget/reject.webp',
        alt: 'Modal to reject entertainment budget requests',
      },
      {
        src: '/images/project-monitoring-system/auth/login.webp',
        alt: 'Login screen for the project monitoring system showing credential inputs.',
      },
    ],
  },
  {
    name: 'AI CV Evaluator',
    description:
      'AI-powered API service for evaluating CVs and project reports against job requirements using RAG and OpenAI GPT models.',
    impact:
      'Enables automated CV screening with semantic search and intelligent scoring, reducing manual review time for HR teams.',
    stack: [
      'NestJS',
      'TypeScript',
      'PostgreSQL',
      'Redis',
      'OpenAI',
      'ChromaDB',
      'BullMQ',
      'Docker',
    ],
    href: 'https://ai-cv-evaluator.onrender.com',
    galleries: [
      {
        src: '/images/ai-cv-evaluator/home.webp',
        alt: 'AI CV Evaluator API documentation homepage showing interactive Swagger interface.',
        priority: true,
      },
      {
        src: '/images/ai-cv-evaluator/result-by-evaluation-id.webp',
        alt: 'Evaluation results page displaying AI-generated CV analysis and scoring.',
      },
    ],
  },
  {
    name: 'Payroll & Leave Operations',
    description:
      'Modular payroll suite with leave management, role-based dashboards, and reusable UI primitives for HR teams.',
    impact:
      'Cut manual reconciliation time by automating workflows and enforcing tax and benefits rules.',
    stack: ['React', 'Node.js', 'Prisma', 'PostgreSQL', 'Docker'],
  },
  {
    name: 'Marketplace GMV Insights',
    description:
      'Data ingestion APIs and dashboards giving business teams near real-time GMV monitoring for multi-marketplace sellers.',
    impact: 'Removed manual CSV crunching and unlocked daily revenue snapshots for operations.',
    stack: ['Golang', 'MySQL', 'Appsmith', 'Docker'],
  },
  {
    name: 'Chatroom',
    description:
      'Real-time chat application built with Ruby on Rails and React, featuring WebSocket-powered instant messaging.',
    impact:
      'Demonstrates modern full-stack development with real-time capabilities and responsive UI design.',
    stack: [
      'Ruby on Rails',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Redis',
      'WebSockets',
      'Tailwind CSS',
    ],
    href: 'https://simple-chatroom-bsn0.onrender.com/',
    galleries: [
      {
        src: '/images/simple-chatroom/global-chatroom.webp',
        alt: 'Global chatroom interface showing real-time messaging with user avatars and timestamps.',
        priority: true,
      },
      {
        src: '/images/simple-chatroom/chatting.webp',
        alt: 'Active chat conversation demonstrating real-time message exchange.',
      },
      {
        src: '/images/simple-chatroom/new-chat-notif.webp',
        alt: 'New message notification system in the chatroom application.',
      },
    ],
  },
  {
    name: 'Clothing Store Web',
    description:
      'Full-stack ecommerce experiment showcasing authentication, product management, and checkout flows.',
    impact: 'Demonstrates end-to-end architecture decisions from schema design to UI polish.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Shadcn UI'],
    href: 'https://falena-store-web.vercel.app/',
  },
  {
    name: 'Payment Point Online Bank (PPOB) Server',
    description:
      'Service layer powering PPOB operations with secure CRUD endpoints, asset storage, and guarded partner access.',
    impact:
      'Centralised billing data and reduced onboarding friction by automating authentication and asset workflows.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'JWT', 'Cloud Storage'],
    href: 'https://nutech-ppob-server.vercel.app/',
  },
  {
    name: 'Online Shop Server',
    description:
      'Commerce-focused REST API managing users and catalogs with role-based safeguards.',
    impact:
      'Enabled new storefront experiments by providing a resilient backend with caching and RBAC baked in.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'JWT'],
    href: 'https://voca-commerce-server.vercel.app/',
  },
];
