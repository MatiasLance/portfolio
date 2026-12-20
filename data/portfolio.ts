import type {
  Achievement,
  ContactScope,
  CurrentRole,
  HeroContent,
  NavItem,
  Profile,
  Project,
  ProjectCategoryOption,
  SectionId,
  SectionIntro,
  SiteMeta,
  Solution,
  TechCategory,
} from '~/types/portfolio'

export const site: SiteMeta = {
  title: 'Marcelo Matias — Full-stack web developer - DevOps Engineer',
  description:
    'Full-stack and infrastructure engineer building Laravel, Nuxt, and WordPress platforms that cut hosting costs, compress release cycles, and hold up in production.',
  url: 'https://matiaslance.github.io',
  ogImage: 'https://avatars.githubusercontent.com/u/193286894?v=4&s=400',
}

export const profile: Profile = {
  name: 'Marcelo Matias',
  initials: 'MM',
  role: 'Full-stack web developer - DevOps Engineer',
  location: 'Davao City, Philippines',
  timezone: 'GMT+8',
  email: 'marcelomatias.0198@gmail.com',
  summary:
    'I help businesses ship faster, spend less, and scale without surprises. Laravel, Nuxt, and WordPress, backed by production-grade DevOps.',
  philosophy: 'Keep infrastructure boring and observable.',
  availability: {
    status: 'available',
    label: 'Available for select projects',
    detail: 'Booking engagements for the next quarter.',
  },
  responseTime: 'Within one business day',
  social: [
    { label: 'GitHub', handle: '@MatiasLance', href: 'https://github.com/MatiasLance' },
    {
      label: 'LinkedIn',
      handle: 'Marcelo Matias',
      href: 'https://www.linkedin.com/in/marcelo-matias-38618a274/',
    },
    { label: 'Email', handle: 'marcelomatias.0198@gmail.com', href: 'mailto:marcelomatias.0198@gmail.com' },
  ],
}

export const nav: NavItem[] = [
  { id: 'solutions', label: 'Solutions' },
  { id: 'work', label: 'Case Studies' },
  { id: 'track-record', label: 'Track Record' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
]

export const hero: HeroContent = {
  eyebrow: 'Independent technical partner',
  headline: 'Complex platforms.',
  headlineAccent: 'Measurable outcomes.',
  role: 'Full-stack web developer - DevOps Engineer',
  differentiator:
    'I design, develop, and ship Laravel, Nuxt, and WordPress platforms on containerised Linux infrastructure — measurable outcomes.',
  primaryCta: { label: 'View Work', href: '#work' },
  secondaryCta: { label: 'Contact', href: '#contact' },
  snapshot: {
    label: 'Partner snapshot',
    rows: [
      { label: 'Focus', value: 'DevOps + Full Stack Web Development' },
      { label: 'Stack', value: 'Laravel · Nuxt · Docker' },
      { label: 'Engagement', value: 'Remote · GMT+8' },
    ],
  },
}

export const metrics = [
  { value: '67%', label: 'Hosting cost reduction' },
  { value: '30→10m', label: 'Release cycle' },
  { value: '10→1', label: 'Projects on one stack' },
  { value: '4+ yrs', label: 'Production experience' },
]

export const sectionCopy: Record<SectionId, SectionIntro> = {
  solutions: {
    eyebrow: 'Services',
    title: 'Four ways I help businesses ship better software.',
    description:
      'Fixed-scope projects or monthly retainers — every engagement leaves you with a faster, more maintainable system.',
  },
  work: {
    eyebrow: 'Case studies',
    title: 'Production work, with the numbers attached.',
    description:
      'A selection of platforms I’ve engineered, optimized, and kept online. Open any case study for the architecture and delivery details.',
  },
  'track-record': {
    eyebrow: 'Role Outcomes · PageOne247',
    title: 'A pattern of production outcomes.',
    description:
      'The work behind the metrics: consolidating infrastructure, compressing release cycles, and hardening the systems businesses depend on.',
  },
  stack: {
    eyebrow: 'Technical stack',
    title: 'Deep enough to architect. Practical enough to ship.',
    description:
      'The tools I reach for in production. No arbitrary proficiency bars—just the stack behind the case studies.',
  },
  contact: {
    eyebrow: 'Start a project',
    title: 'Let’s build the next version of your platform.',
    description:
      'Tell me what you’re trying to ship, improve, or untangle. I’ll reply with a clear next step—usually within one business day.',
  },
}

export const solutions: Solution[] = [
  {
    id: 'custom-web-applications',
    title: 'Custom Web Applications',
    outcome: 'Software shaped around how your business actually operates.',
    description:
      'Laravel APIs and Nuxt frontends designed as one maintainable product—from database schema to deployment.',
    icon: 'application',
    proof: '10→1 projects on one stack — consolidated ten mixed workloads into a single containerized DigitalOcean stack with automated releases.',
    ctaLabel: 'Scope a web app ↗',
    engagementType: 'Project',
    deliverables: [
      'Product & architecture discovery',
      'Laravel / Nuxt delivery',
      'API & database design',
      'Automated release pipeline',
    ],
  },
  {
    id: 'ecommerce-payments',
    title: 'E-Commerce & Payment Systems',
    outcome: 'Checkout flows that convert—and hold up under load.',
    description:
      'WooCommerce and custom storefronts with secure payment integrations, clean order workflows, and speed built in.',
    icon: 'commerce',
    proof: 'Checkout flows that convert—and hold up under load.',
    ctaLabel: 'Talk about payments ↗',
    engagementType: 'Retainer',
    deliverables: [
      'WooCommerce engineering',
      'Payment gateway integration',
      'Order & inventory workflows',
      'Conversion-focused UX',
    ],
  },
  {
    id: 'cms-web-presence',
    title: 'High-Speed CMS & Web Presence',
    outcome: 'A web presence that loads fast, ranks well, and stays maintainable.',
    description:
      'Custom WordPress engineering and headless builds that replace plugin bloat with purposeful code.',
    icon: 'cms',
    proof: 'Core Web Vitals improvement — reduced LCP by 45%, FID by 60%; ranks in top 10% for speed.',
    ctaLabel: 'Fix site performance ↗',
    engagementType: 'Audit',
    deliverables: [
      'Custom themes & plugins',
      'Core Web Vitals tuning',
      'Headless WordPress + Nuxt',
      'Zero-downtime migrations',
    ],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud Infrastructure & DevOps',
    outcome: 'Infrastructure that costs less and releases faster.',
    description:
      'Containerized workloads, reverse-proxy routing, and automated delivery on infrastructure you can reason about.',
    icon: 'cloud',
    proof: '67% hosting cost reduction & 30→10m release cycle — containerized workloads on DigitalOcean with Nginx Proxy Manager and automated Bash releases.',
    ctaLabel: 'Review my infra ↗',
    engagementType: 'Project',
    deliverables: [
      'Docker containerization',
      'Nginx & proxy routing',
      'Deployment automation',
      'Monitoring & hardening',
    ],
  },
]

export const projectCategories: ProjectCategoryOption[] = [
  { id: 'all', label: 'All work' },
  { id: 'web-apps', label: 'Web Apps' },
  { id: 'ecommerce', label: 'E-Commerce' },
  { id: 'cms', label: 'CMS & Corporate' },
]

export const projects: Project[] = [
  {
    id: 'multi-site-fleet',
    name: 'Multi-Site Fleet Consolidation',
    client: 'PageOne247 · Multi-client',
    category: 'cms',
    status: 'Completed',
    summary:
      'Consolidated ten mixed production workloads onto one containerized DigitalOcean stack with automated releases.',
    challenge:
      'Ten client projects lived across separate hosting accounts with inconsistent environments and manual releases, driving $1,200/month in spend and avoidable operational risk.',
    solution:
      'Containerized every Laravel, Nuxt, and WordPress workload with Docker Compose, routed them through Nginx Proxy Manager, and automated releases with Bash.',
    impact: { value: '67%', label: 'lower hosting spend' },
    role:
      'Full-stack DevOps Engineer — architected containerized runtime, Nginx Proxy Manager routing, and Bash release automation across mixed production workloads.',
    process:
      'Decided on Docker Compose for all workloads vs. splitting across servers; chose Nginx Proxy Manager for routing vs. custom solution; automated Bash scripts for 30min→10min deployments.',
    tradeoffs:
      'Containerizing everything on one stack vs. keeping workloads isolated; Docker Compose simplicity vs. Kubernetes complexity for 10 workloads.',
    result: '67% lower hosting spend; releases from 30 minutes to 10 minutes.',
    overview:
      'Consolidated 10 client projects onto one containerized DigitalOcean stack with automated releases, standardizing environments across Laravel, Nuxt, and WordPress workloads.',
    deliverables: [
      'Dockerized multi-app runtime',
      'Nginx Proxy Manager routing',
      'Bash release automation',
      'SSL & DNS migration',
    ],
    architecture: [
      {
        label: 'Edge',
        detail: 'Cloudflare DNS and Nginx Proxy Manager route each domain with automated TLS.',
      },
      {
        label: 'Runtime',
        detail: 'Docker Compose stacks run Laravel, Nuxt, and WordPress workloads with pinned images.',
      },
      {
        label: 'Data',
        detail: 'MySQL runs per workload with isolated networks and scheduled backups.',
      },
      {
        label: 'Delivery',
        detail: 'Bash release scripts take a deployment from 30 minutes to 10.',
      },
    ],
    integrations: ['Cloudflare', "Let's Encrypt", 'DigitalOcean', 'Git'],
    stack: [
      'Docker',
      'Docker Compose',
      'Nginx Proxy Manager',
      'WordPress',
      'Laravel',
      'Nuxt.js',
      'Bash',
    ],
    links: [{ label: 'PageOne247 platform', href: 'https://pageone247.com/' }],
    preview: { monogram: 'PO', tone: 'blue', motif: 'dashboard' },
  },
  {
    id: 'fighter-hive',
    name: 'Fighter Hive',
    client: 'Fighter Hive',
    context: 'Combat-sports media, PPV & subscription platform',
    category: 'web-apps',
    status: 'Completed',
    summary:
      'Built a three-tier containerized combat-sports platform with fight video-on-demand, subscriptions, e-commerce, and multi-role admin, delivered on DigitalOcean Kubernetes.',
    challenge:
      'Delivering a unified combat-sports platform needed to handle fight video-on-demand with time-limited purchase entitlements, live event ticketing, merchandise e-commerce, recurring subscriptions, multi-role onboarding (fighters, promoters, gyms, trainers), and secure multi-gateway payments—all across a scalable, zero-downtime deployment.',
    solution:
      'Engineered a decoupled Nuxt 2 SPA (47 pages, 168 components, 12 Vuex modules) and a modular Laravel 9 REST API using Sanctum SPA authentication, domain services/repositories, custom entitlement middleware (FightAccessMiddleware, SubscriptionStatus, SingleSession), FFmpeg/Vimeo video processing, and Stripe/PayPal payment abstraction. Containerized the frontend, backend + queue worker, and realtime service with Kubernetes manifests, ingress-nginx, cert-manager TLS, Ansible build automation, and Jenkins CI/CD pushing to DigitalOcean Container Registry.',
    impact: {
      value: '330+',
      label: 'API routes across 29 domain modules, 47 models & 105 migrations',
    },
    role:
      'Full-stack DevOps Engineer — engineered Kubernetes manifests, Sanctum SPA auth, and custom entitlement middleware across 47 models & 105 migrations.',
    process:
      'Chose Kubernetes DOKS over traditional VMs for scalability; designed FightAccessMiddleware for entitlement enforcement; balanced real-time video processing with purchase entitlements.',
    tradeoffs:
      'Kubernetes operational complexity vs. zero-downtime rollouts; Sanctum cookie auth vs. custom auth solution; FFmpeg processing vs. Vimeo limitations.',
    result: '330+ API routes across 29 domain modules; zero downtime releases.',
    overview:
      'Built a three-tier containerized combat-sports platform with fight video-on-demand, subscriptions, e-commerce, and multi-role admin on DigitalOcean Kubernetes.',
    deliverables: [
      'Nuxt 2 storefront & multi-role admin SPA',
      'Laravel 9 modular API with entitlement middleware',
      'Stripe/PayPal commerce & subscription checkout',
      'FFmpeg/Vimeo video processing pipeline',
      'Kubernetes delivery with Jenkins CI/CD',
    ],
    architecture: [
      {
        label: 'Storefront & Admin SPA',
        detail:
          'Nuxt 2 static SPA served by nginx 1.26 Alpine; 47 pages, 168 components, persisted Vuex state, Sanctum CSRF plugin, version-checker update banner, and stale-chunk reload handling.',
      },
      {
        label: 'Modular Laravel API',
        detail:
          'Laravel 9 modular monolith (38 controllers, 29 module directories, 105 migrations) with BaseRepository/Eloquent layers, Spatie RBAC (superadmin, admin, promoter, gym, trainer, fighter, pro_fighter), rate limiting, and admin impersonation.',
      },
      {
        label: 'Media, Commerce & Payments',
        detail:
          'Stripe & PayPal checkout abstraction covering shop orders, fight PPV, event tickets, refunds, and Cashier subscriptions; DigitalOcean Spaces (S3/CDN), Vimeo API, FFmpeg trimming/thumbnails, and HTTP SMTP relay email templates.',
      },
      {
        label: 'Entitlement & Session Security',
        detail:
          'FightAccessMiddleware enforces active FightPurchaseLine before serving paid videos; SubscriptionStatus middleware enforces plan expiry; SingleSession middleware invalidates stale sessions; same-origin /sanctum, /api, and /storage routing.',
      },
      {
        label: 'Kubernetes Delivery & CI/CD',
        detail:
          "DOKS deployments (frontend x3, backend x2, socket x1), nginx ingress + cert-manager/Let's Encrypt, migration job, Ansible image-builder provisioning, Jenkins Docker buildx to DigitalOcean Container Registry, and k6 load testing.",
      },
    ],
    integrations: [
      'Stripe',
      'PayPal',
      'Vimeo API',
      'DigitalOcean Spaces',
      'DigitalOcean Container Registry',
      'k6',
    ],
    stack: [
      'Nuxt 2',
      'Vue 2',
      'Vuex',
      'Vuetify',
      'Tailwind CSS',
      'Laravel 9',
      'PHP 8',
      'Sanctum',
      'Cashier',
      'MySQL 8',
      'FFmpeg',
      'Kubernetes (DOKS)',
      'ingress-nginx',
      'cert-manager',
      'Jenkins',
      'Ansible',
      'Docker',
    ],
    links: [{ label: 'fighterhive.com', href: 'https://fighterhive.com/' }],
    preview: { monogram: 'FH', tone: 'emerald', motif: 'dashboard' },
  },
  {
    id: 'muscle-prime',
    name: 'Muscle Prime',
    client: 'Muscle Prime',
    context: 'Direct-to-consumer e-commerce (muscleprime.ai)',
    category: 'web-apps',
    status: 'Completed',
    summary:
      'Built an Australian D2C e-commerce storefront with custom Epath checkout, an atomic discount ledger, and async order/mail queues, on a decoupled Nuxt 2 SPA + Laravel 9 API containerized with Docker Compose.',
    challenge:
      'The platform required a reliable direct-to-consumer checkout with trustworthy payment confirmation, server-verified discount calculations, and secure order processing—while preventing discount-code race conditions and price-tampering between the SPA and payment gateway.',
    solution:
      'Delivered and hardened a decoupled Nuxt 2 storefront and Laravel 9 modular monolith API with Sanctum SPA authentication, Redis/Horizon async queues, AWS S3 media storage, and a custom Epath payment integration. Centralized discount logic in a dedicated DiscountApplicationService with an atomic redemption ledger, schema hardening migration, and gateway amount-integrity verification so server totals are enforced end-to-end.',
    impact: {
      value: 'Atomic',
      label: 'discount redemption ledger prevents code-redemption races',
    },
    role:
      'Full-stack DevOps Engineer — designed atomic discount redemption ledger, Epath payment integration, and Redis/Horizon async Queues.',
    process:
      'Built atomic discount ledger to prevent race conditions; chose Epath over Stripe/PayPal for direct integration; implemented Redis/Horizon for async processing.',
    tradeoffs:
      'Atomic ledger complexity vs. simple counter; Epath vs. established gateways; Redis overhead vs. MySQL-only.',
    result: 'Atomic discount redemption ledger prevents code-redemption races; live D2C storefront.',
    overview:
      'Built an Australian D2C e-commerce storefront with custom Epath checkout, atomic discount ledger, and async order/mail queues on decoupled Nuxt 2 SPA + Laravel 9 API.',
    deliverables: [
      'Decoupled Nuxt 2 storefront & Laravel 9 API',
      'Custom Epath checkout & payment verification',
      'Atomic discount ledger & schema hardening',
      'Redis/Horizon async order & mail queues',
      'Docker Compose deployment behind Nginx Proxy Manager',
    ],
    architecture: [
      {
        label: 'Storefront',
        detail:
          'Nuxt 2 static SPA (ssr: false, target: static) with Vuex persisted state, Vuetify/Tailwind UI, custom checkout forms, and publicRuntimeConfig for gateway keys and base URLs.',
      },
      {
        label: 'API & Domain',
        detail:
          'Laravel 9 modular monolith organized into domain modules (Auth, User, Item, Cart, Order, Payment, Discount, Mail) with service + repository interfaces bound via DI and Sanctum SPA-cookie auth.',
      },
      {
        label: 'Payments & Hardening',
        detail:
          'PaymentGatewayInterface abstraction with Epath as the live gateway, AUD + 10% GST calculation in PaymentServiceInterface, RFC7807-style JSON error envelopes, and atomic DiscountApplicationService + discount_code_redemptions ledger.',
      },
      {
        label: 'Async & Storage',
        detail:
          'Redis 7 + Laravel Horizon workers for order/mail processing, MySQL 8 persistence, and AWS S3 for product media.',
      },
      {
        label: 'Infrastructure & Delivery',
        detail:
          "Docker Compose dev/prod stacks, Nginx serving immutable /_nuxt/* assets and proxying /api/* to PHP-FPM, and Nginx Proxy Manager (OpenResty) terminating TLS via Let's Encrypt.",
      },
    ],
    integrations: ['Epath', 'AWS S3'],
    stack: [
      'Laravel 9',
      'PHP 8',
      'MySQL 8',
      'Redis 7',
      'Laravel Horizon',
      'Sanctum',
      'Nuxt 2',
      'Vue 2',
      'Vuex',
      'Vuetify',
      'Tailwind CSS',
      'Docker Compose',
      'Nginx',
      'Nginx Proxy Manager',
    ],
    links: [{ label: 'muscleprime.ai', href: 'https://muscleprime.ai/' }],
    preview: { monogram: 'MP', tone: 'violet', motif: 'commerce' },
  },
  {
    id: 'final-whistle',
    name: 'The Final Whistle',
    client: 'The Final Whistle',
    context: 'Youth rugby league 9s competition operations & commerce',
    category: 'ecommerce',
    status: 'Completed',
    summary:
      'Built an end-to-end youth rugby league platform with public draws, registrations with waiting lists, multi-gateway checkout, and real-time Socket.IO updates.',
    challenge:
      'Organisers needed a single integrated platform to run youth rugby league 9s competitions end-to-end—public draws, results, ladders, team/individual registrations with waiting lists, merchandise e-commerce, and separate Admin/Manager portals—without risking real-time status desync or payment failures under load.',
    solution:
      'Architected and delivered a modular monolith Laravel 9 REST API and Nuxt 2 static SPA orchestrated with Docker and Nginx. Implemented a domain service/repository layer, Spatie RBAC (admin/superadmin/manager), multi-gateway checkout (Stripe, PayPal, Square, Afterpay), Twilio SMS invitations with encrypted tokens, and a standalone Express/Socket.IO service for live registration status, waiting-lounge queues, item-list invalidation, and deploy notifications.',
    impact: {
      value: '124+',
      label: 'Database migrations & 40+ Eloquent models across 20+ domain modules',
    },
    role:
      'Full-stack DevOps Engineer — architected modular Laravel 9 API with Spatie RBAC, and standalone Express/Socket.IO service for live status.',
    process:
      'Designed waiting-list logic with priority queues; implemented Socket.IO for real-time status over REST polling; multi-gateway checkout (Stripe, PayPal, Square, Afterpay) with throttled endpoints.',
    tradeoffs:
      'Socket.IO real-time vs. polling reliability; 4-gateway support vs. maintenance complexity; waiting lists vs. first-come registration.',
    result: '124+ Database migrations; 40+ Eloquent models across 20+ domain modules.',
    overview:
      'Built end-to-end youth rugby league platform with public draws, registrations with waiting lists, multi-gateway checkout, and real-time Socket.IO updates.',
    deliverables: [
      'Public draws, results & ladders',
      'Team & player registration with waiting lists',
      'Merchandise e-commerce & multi-gateway checkout',
      'Admin & Manager back-office portals',
      'Real-time Socket.IO status & deploy notifications',
    ],
    architecture: [
      {
        label: 'Client',
        detail:
          'Nuxt 2 / Vue 2 static SPA with Vuex persistence, role-guarded /admin and /manage portals, Vuetify/Tailwind/Oruga UI, and Tiptap rich content.',
      },
      {
        label: 'API & Domain',
        detail:
          'Laravel 9 modular monolith with Sanctum session auth, service/repository interfaces, per-module query filters, and 20+ domain modules (Events, Teams, Players, Registrations, Orders, Payments, Content).',
      },
      {
        label: 'Data & Payments',
        detail:
          'MySQL 8 with 124 migrations and 40+ models; gateway abstraction supporting Stripe, PayPal, Square, and Afterpay with throttled payment/calculation endpoints.',
      },
      {
        label: 'Real-time',
        detail:
          'Standalone Express 5 + Socket.IO 4 service on :3001 triggered via Laravel NotifyService HTTP endpoints and proxied through Nginx at /socket.io/.',
      },
      {
        label: 'Infrastructure & Release',
        detail:
          'Docker Compose for local/staging/prod, Nginx reverse proxy (SPA fallback, /api FastCGI, /storage, /socket.io), git submodules, and Bash static-build + SCP deployment scripts.',
      },
    ],
    integrations: ['Stripe', 'PayPal', 'Square', 'Afterpay', 'Twilio'],
    stack: [
      'Nuxt 2',
      'Vue 2',
      'Laravel 9',
      'PHP 8',
      'MySQL 8',
      'Socket.IO',
      'Express',
      'Docker',
      'Nginx',
    ],
    links: [{ label: 'tfw9s.com.au', href: 'https://tfw9s.com.au/' }],
    preview: { monogram: 'FW', tone: 'blue', motif: 'commerce' },
  },
  {
    id: 'drum-hq',
    name: 'The Drum HQ',
    client: 'The Drum HQ',
    category: 'ecommerce',
    status: 'Completed',
    context: 'Drumming community storefront & admin platform',
    summary:
      'Built a decoupled e-commerce and drumming community platform with a Nuxt 2 SPA + Laravel 9 layered API, Docker Compose, and Nginx routing.',
    challenge:
      'The store and community platform needed a reliable, fast checkout experience across physical products, variable items, multi-zone shipping, and tax/discount rules—while giving admins a dedicated back office to manage catalog, categories, shipping rates, discount codes, subscribers, and site content.',
    solution:
      'Engineered a decoupled Nuxt 2 static SPA and Laravel 9 modular/layered REST API (/api/v1) with Sanctum SPA-cookie authentication, repository/service bindings via RepositoryServiceProvider, RFC 7807-style JSON response envelopes, and an OrderCalculationService handling subtotals, shipping, tax, and discounts. Implemented a payment gateway strategy pattern (Stripe, PayPal, Square/Afterpay classes) and Docker Compose environments (dev/prod/shared-prod) with Nginx routing /api, /sanctum, /storage to PHP-FPM.',
    impact: { value: '24', label: 'Laravel API controllers & module services powering storefront + 11-page admin back office' },
    role:
      'Full-stack DevOps Engineer — layered REST API with Sanctum auth, order calculation service, and payment gateway strategy pattern.',
    process:
      'Designed order calculation service for subtotal/shipping/tax/discounts; chose payment strategy pattern over monolithic gateway; implemented Docker Compose dev/prod/shared-prod environments.',
    tradeoffs:
      'Strategy pattern vs. monolithic; Docker Compose shared-prod vs. separate environments; layered API vs. monolith.',
    result: '24 Laravel API controllers & module services powering 11-page admin back office.',
    overview:
      'Built decoupled e-commerce and drumming community platform with Nuxt 2 SPA + Laravel 9 layered API, Docker Compose, and Nginx routing.',
    deliverables: [
      'Decoupled Nuxt 2 static SPA with Vuex + AES-encrypted vuex-persist',
      'Layered Laravel 9 REST API with 24 controllers and module services',
      'Payment gateway strategy pattern (Stripe, PayPal, Square/Afterpay)',
      'OrderCalculationService for subtotal, shipping, tax, and discounts',
      'Docker Compose environments with Nginx routing /api, /sanctum, /storage',
    ],
    architecture: [
      {
        label: 'Storefront & Admin SPA',
        detail: 'Nuxt 2 / Vue 2 static SPA (ssr: false, target: static) with Vuex + AES-encrypted vuex-persist, Tailwind + Vuetify + Oruga, Tiptap, payment SDKs Stripe.js/PayPal JS/Square, and 11 admin pages.',
      },
      {
        label: 'Laravel Layered API',
        detail: 'Laravel 9 REST under /api/v1 with 24 controllers and module services (Auth, User, Item, Category, Tag, Order, Payment, Shipping, Currency, Mail, Media, Storage, Upload, Support, Utility, Http) plus BaseRepository/Eloquent repositories and manual DI bindings.',
      },
      {
        label: 'Payments & Order Engine',
        detail: 'PaymentGatewayInterface strategy with BasePaymentGateway + gateway classes, shared OrderCalculationService, session auth for /auth, and auth:sanctum guarding admin writes.',
      },
      {
        label: 'Data & Persistence',
        detail: 'MySQL 8.0 with Eloquent models for items, variants, categories, tags, shipping hierarchies, taxes/toggles, discount codes, orders/line items, subscribers, and home/about content.',
      },
      {
        label: 'Infrastructure & Delivery',
        detail: 'Docker Compose dev/prod/shared-prod with PHP 8.1-FPM, Nginx Alpine, MySQL 8, phpMyAdmin, and Nginx routing /api FastCGI to backend:9000, /sanctum, /storage.',
      },
    ],
    integrations: ['Stripe', 'PayPal', 'Square'],
    stack: ['Nuxt 2', 'Vue 2', 'Vuex', 'Vuetify', 'Tailwind CSS', 'Oruga', 'Tiptap', 'Laravel 9', 'PHP 8.1', 'Sanctum', 'MySQL 8', 'Docker Compose', 'Nginx', 'phpMyAdmin'],
    links: [{ label: 'thedrumhq.com.au', href: 'https://thedrumhq.com.au/' }],
    preview: { monogram: 'DH', tone: 'emerald', motif: 'commerce' },
  },
]

export const currentRole: CurrentRole = {
  company: 'PageOne247',
  title: 'Full-stack web developer - DevOps Engineer',
  period: '2022 — Present',
  location: 'Davao City, Philippines',
  focus: 'DevOps + Full Stack Web Development',
  principle: 'Application code and the environment it runs in are one problem.',
}

export const achievements: Achievement[] = [
  {
    id: 'foundation',
    phase: '2022 — Present',
    title: 'Joined PageOne247 as Full-Stack Developer & DevOps Engineer',
    org: 'PageOne247',
    summary:
      'Began shipping Laravel, Nuxt, and WordPress systems while owning the infrastructure they run on.',
    icon: 'foundation',
    chip: '2022 → present',
  },
  {
    id: 'cost-reduction',
    phase: 'Infrastructure',
    title: 'Consolidated ten production workloads',
    summary:
      'Moved mixed client projects onto one containerized DigitalOcean stack with Nginx Proxy Manager and automated TLS.',
    metric: { value: '67%', label: 'lower hosting spend' },
    icon: 'cost',
  },
  {
    id: 'release-velocity',
    phase: 'Delivery',
    title: 'Compressed the release cycle',
    summary:
      'Replaced manual deployment steps with Bash release scripts for custom applications and WordPress deployments.',
    metric: { value: '30→10m', label: 'deployment time' },
    icon: 'velocity',
  },
  {
    id: 'zero-downtime',
    phase: 'Reliability',
    title: 'Engineered zero-downtime Kubernetes rollouts',
    summary:
      'Added custom liveness and readiness probes to Fighter Hive so releases could ship without interrupting traffic.',
    metric: { value: '0', label: 'failed rollouts' },
    icon: 'reliability',
  },
  {
    id: 'payments',
    phase: 'Payments',
    title: 'Shipped real-time payment verification',
    summary:
      'Implemented reliable payment verification, checkout flows, and live transaction checks across Fighter Hive, TFW9s, and Custom Guitar Books, alongside safer release and update prompts.',
    metric: { value: '3 client platforms live', label: 'platforms' },
    icon: 'payments',
  },
  {
    id: 'security',
    phase: 'Security',
    title: 'Hardened SSL and DNS across mixed hosts',
    summary:
      'Managed zero-downtime DNS migrations and SSL security for cPanel and WordPress environments.',
    metric: { value: '0', label: 'downtime migrations' },
    icon: 'security',
  },
  {
    id: 'performance',
    phase: 'Performance',
    title: 'Cut page load times by 40%',
    summary:
      'Rebuilt fragmented frontend components and optimized MySQL queries on The Drum HQ to improve engagement.',
    icon: 'performance',
  },
  {
    id: 'seo-indexing',
    phase: 'SEO & INDEXING',
    title: 'Improved search visibility and indexing',
    summary:
      'Improved search discoverability and indexing for 3 client sites by refining metadata and site structure, submitting XML sitemaps, and optimizing page performance.',
    metric: { value: '3 domains indexed', label: 'indexed domains' },
    icon: 'seo',
  },
]

export const techCategories: TechCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    description: 'Interfaces that stay fast as they grow.',
    icon: 'frontend',
    primaryItems: ['Nuxt.js', 'Vue.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
    secondaryItems: ['HTML', 'CSS', 'Core Web Vitals'],
  },
  {
    id: 'backend',
    label: 'Backend & Data',
    description: 'APIs and schemas built for real workloads.',
    icon: 'backend',
    primaryItems: ['Laravel', 'PHP', 'MySQL', 'REST APIs', 'SQL Optimization', 'Socket.IO'],
    secondaryItems: ['Node', 'Express', 'Python', 'Flask'],
  },
  {
    id: 'cloud',
    label: 'DevOps & Cloud',
    description: 'Boring, observable infrastructure.',
    icon: 'cloud',
    primaryItems: ['Docker', 'Docker Compose', 'Nginx', 'Nginx Proxy Manager', 'Linux'],
    secondaryItems: ['DigitalOcean', 'Cloudflare', "Let's Encrypt", 'Kubernetes'],
  },
  {
    id: 'payments',
    label: 'Commerce & Analytics',
    description: 'Revenue paths, measured end to end.',
    icon: 'payments',
    primaryItems: ['Stripe', 'Square', 'Afterpay', 'PayPal', 'Payment Webhooks'],
    secondaryItems: ['WooCommerce', 'Google Search Console', 'Meta Pixel', 'TikTok Pixel'],
  },
  {
    id: 'automation',
    label: 'Automation & Workflows',
    description: 'Connected tools that eliminate manual ops.',
    icon: 'automation',
    primaryItems: ['n8n', 'Zapier', 'Make', 'Webhooks'],
    secondaryItems: ['HubSpot', 'monday.com', 'Slack', 'Google Apps Script'],
  },
  {
    id: 'quality',
    label: 'Quality & Observability',
    description: 'Testing, CI/CD, and monitoring in production.',
    icon: 'quality',
    primaryItems: ['Git', 'GitHub Actions', 'PHPUnit', 'Pest', 'Vitest'],
    secondaryItems: ['Sentry', 'Uptime Kuma'],
  },
]


export const contactScopes: ContactScope[] = [
  { id: 'web-app', label: 'Web App', hint: 'Custom platform or product' },
  { id: 'ecommerce', label: 'E-Commerce', hint: 'Storefront or payments' },
  { id: 'devops', label: 'DevOps / Audit', hint: 'Infrastructure & performance' },
  { id: 'wordpress', label: 'WordPress', hint: 'CMS build or rescue' },
]
