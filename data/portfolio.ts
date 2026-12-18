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
  StackNote,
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
    'I help teams ship faster, spend less, and scale without surprises. Laravel, Nuxt, and WordPress, backed by production-grade DevOps.',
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
  description:
    'DevOps Engineer and Full Stack Web Developer (4+ years’ experience)\n\n' +
    'Combining both software development and systems administration I design, develop and implement web solutions. Alongside developing Laravel and Nuxt.js/Vue.js based apps – I also containerise, setup Nginx and Nginx Proxy Manager and administer Linux systems. Automating is another key area that I support.',
  primaryCta: { label: 'Explore case studies', href: '#work' },
  secondaryCta: { label: 'Book a consultation', href: '#contact' },
  note: 'Currently engineering at PageOne247',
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
    eyebrow: 'Solutions',
    title: 'Four ways I help teams ship better software.',
    description:
      'Engagements scoped around outcomes, not billable hours. Every build is intended to leave your team with a faster, more maintainable system.',
  },
  work: {
    eyebrow: 'Case studies',
    title: 'Production work, with the numbers attached.',
    description:
      'A selection of platforms I’ve engineered, optimized, and kept online. Open any case study for the architecture and delivery details.',
  },
  'track-record': {
    eyebrow: 'Track record',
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
      'Consolidated ten mixed production workloads onto one containerized DigitalOcean stack—without splitting apps across servers.',
    challenge:
      'Ten client projects lived across separate hosting accounts with inconsistent environments and manual releases, driving $1,200/month in spend and avoidable operational risk.',
    solution:
      'Containerized every Laravel, Nuxt, and WordPress workload with Docker Compose, routed them through Nginx Proxy Manager, and automated releases with Bash.',
    impact: { value: '67%', label: 'lower hosting spend' },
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
      'DigitalOcean',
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
      'A three-tier, containerized combat-sports media and commerce platform—combining fight video-on-demand, live event access, subscriptions, e-commerce, and multi-role admin—delivered on DigitalOcean Kubernetes.',
    challenge:
      'Delivering a unified combat-sports platform needed to handle fight video-on-demand with time-limited purchase entitlements, live event ticketing, merchandise e-commerce, recurring subscriptions, multi-role onboarding (fighters, promoters, gyms, trainers), and secure multi-gateway payments—all across a scalable, zero-downtime deployment.',
    solution:
      'Engineered a decoupled Nuxt 2 SPA (47 pages, 168 components, 12 Vuex modules) and a modular Laravel 9 REST API using Sanctum SPA authentication, domain services/repositories, custom entitlement middleware (FightAccessMiddleware, SubscriptionStatus, SingleSession), FFmpeg/Vimeo video processing, and Stripe/PayPal payment abstraction. Containerized the frontend, backend + queue worker, and realtime service with Kubernetes manifests, ingress-nginx, cert-manager TLS, Ansible build automation, and Jenkins CI/CD pushing to DigitalOcean Container Registry.',
    impact: {
      value: '330+',
      label: 'API routes across 29 domain modules, 47 models & 105 migrations',
    },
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
      'Stripe',
      'PayPal',
      'FFmpeg',
      'Vimeo API',
      'DigitalOcean Spaces',
      'Kubernetes (DOKS)',
      'ingress-nginx',
      'cert-manager',
      'Jenkins',
      'Ansible',
      'Docker',
      'k6',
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
      'Australian D2C e-commerce storefront and admin back office built as a decoupled Nuxt 2 static SPA + Laravel 9 modular monolith API, containerized with Docker Compose behind Nginx Proxy Manager.',
    challenge:
      'The platform required a reliable direct-to-consumer checkout with trustworthy payment confirmation, server-verified discount calculations, and secure order processing—while preventing discount-code race conditions and price-tampering between the SPA and payment gateway.',
    solution:
      'Delivered and hardened a decoupled Nuxt 2 storefront and Laravel 9 modular monolith API with Sanctum SPA authentication, Redis/Horizon async queues, AWS S3 media storage, and a custom Epath payment integration. Centralized discount logic in a dedicated DiscountApplicationService with an atomic redemption ledger, schema hardening migration, and gateway amount-integrity verification so server totals are enforced end-to-end.',
    impact: {
      value: 'Live',
      label: 'D2C storefront + custom Epath checkout & hardened discount ledger',
    },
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
    integrations: ['Epath', 'AWS S3', 'Redis 7', 'Nginx Proxy Manager'],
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
      'AWS S3',
      'Epath',
    ],
    links: [{ label: 'muscleprime.ai', href: 'https://muscleprime.ai/' }],
    preview: { monogram: 'MP', tone: 'violet', motif: 'commerce' },
  },
  {
    id: 'grandpas-dairy',
    name: "Grandpa's Dairy",
    client: "Grandpa's Dairy",
    category: 'ecommerce',
    status: 'Completed',
    summary: 'A secure, scalable WooCommerce catalog for a farm-fresh dairy brand.',
    challenge:
      'A family-run producer needed a branded ordering experience, straightforward category management, and secure transactions without a heavy platform.',
    solution:
      'Built custom product workflows, tuned WooCommerce performance, and hardened SSL and DNS management for reliable checkout.',
    impact: { value: 'SSL', label: 'hardened checkout' },
    deliverables: [
      'Custom product workflows',
      'WooCommerce optimization',
      'SSL & DNS hardening',
      'Brand-led storefront',
    ],
    architecture: [
      {
        label: 'Edge',
        detail: 'Cloudflare manages DNS and TLS for a secure, resilient storefront.',
      },
      {
        label: 'Commerce',
        detail: 'WordPress and WooCommerce handle catalog, orders, and product categories.',
      },
      {
        label: 'Data',
        detail: 'MySQL stores product, customer, and order records.',
      },
      {
        label: 'Operations',
        detail: 'Managed deployment keeps plugins, certificates, and backups current.',
      },
    ],
    integrations: ['Cloudflare', 'WooCommerce', 'MySQL'],
    stack: ['WordPress', 'WooCommerce', 'PHP', 'MySQL', 'Cloudflare'],
    links: [{ label: 'grandpasdairy.au', href: 'https://grandpasdairy.au/' }],
    preview: { monogram: 'GD', tone: 'amber', motif: 'commerce' },
  },
  {
    id: 'final-whistle',
    name: 'The Final Whistle',
    client: 'The Final Whistle',
    context: 'Youth rugby league 9s competition operations & commerce',
    category: 'ecommerce',
    status: 'Completed',
    summary:
      'End-to-end youth rugby league competition platform combining public draws/ladders, team & player registrations, merchandise e-commerce, multi-portal back office, and real-time Socket.IO updates.',
    challenge:
      'Organisers needed a single integrated platform to run youth rugby league 9s competitions end-to-end—public draws, results, ladders, team/individual registrations with waiting lists, merchandise e-commerce, and separate Admin/Manager portals—without risking real-time status desync or payment failures under load.',
    solution:
      'Architected and delivered a modular monolith Laravel 9 REST API and Nuxt 2 static SPA orchestrated with Docker and Nginx. Implemented a domain service/repository layer, Spatie RBAC (admin/superadmin/manager), multi-gateway checkout (Stripe, PayPal, Square, Afterpay), Twilio SMS invitations with encrypted tokens, and a standalone Express/Socket.IO service for live registration status, waiting-lounge queues, item-list invalidation, and deploy notifications.',
    impact: {
      value: '124+',
      label: 'Database migrations & 40+ Eloquent models across 20+ domain modules',
    },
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
    integrations: ['Stripe', 'PayPal', 'Square', 'Afterpay', 'Twilio', 'Socket.IO'],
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
      'Stripe',
      'Square',
      'PayPal',
      'Afterpay',
      'Twilio',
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
    summary: 'A premium drumming community and store, rebuilt for speed.',
    challenge:
      'Slow page loads and fragmented frontend components were costing engagement and conversions.',
    solution:
      'Refined the UI, resolved frontend defects, optimized database queries, and cut page load times by 40%.',
    impact: { value: '40%', label: 'faster page loads' },
    deliverables: [
      'UI/UX refinement',
      'Frontend defect cleanup',
      'Query optimization',
      'SEO metadata',
    ],
    architecture: [
      {
        label: 'Frontend',
        detail: 'Vue.js components rebuilt into a consistent, responsive interface.',
      },
      {
        label: 'Application',
        detail: 'PHP application serves store and community content.',
      },
      {
        label: 'Data',
        detail: 'MySQL query optimization removed the largest page-load bottlenecks.',
      },
      {
        label: 'Discovery',
        detail: 'SEO metadata and semantic structure improve search visibility.',
      },
    ],
    integrations: ['MySQL', 'SEO tooling'],
    stack: ['Vue.js', 'PHP', 'MySQL', 'SEO', 'Performance Optimization'],
    links: [{ label: 'thedrumhq.com.au', href: 'https://thedrumhq.com.au/' }],
    preview: { monogram: 'DH', tone: 'emerald', motif: 'commerce' },
  },
  {
    id: 'plumbing-express',
    name: 'Plumbing Express Solutions',
    client: 'Plumbing Express Solutions',
    category: 'cms',
    status: 'Completed',
    summary: 'A fast, always-on local service site engineered for lead capture.',
    challenge:
      'The business needed a dependable 24/7 presence, local SEO structure, and zero-downtime hosting.',
    solution:
      'Engineered a custom WordPress layout, optimized Core Web Vitals, and configured secure server deployment.',
    impact: { value: '24/7', label: 'lead capture' },
    deliverables: [
      'Custom WordPress layout',
      'Core Web Vitals tuning',
      'Secure server deployment',
      'Local SEO structure',
    ],
    architecture: [
      {
        label: 'Edge',
        detail: 'Nginx serves cached pages with TLS configured at the server.',
      },
      {
        label: 'CMS',
        detail: 'Custom WordPress templates keep service pages easy to update.',
      },
      {
        label: 'Performance',
        detail: 'Core Web Vitals tuning prioritizes fast mobile loads.',
      },
      {
        label: 'Hosting',
        detail: 'DigitalOcean deployment keeps the site available around the clock.',
      },
    ],
    integrations: ['DigitalOcean', 'Nginx', 'WordPress'],
    stack: ['WordPress', 'PHP', 'CSS3', 'DigitalOcean', 'Nginx'],
    links: [
      { label: 'plumbingexpresssolutions.com', href: 'https://plumbingexpresssolutions.com/' },
    ],
    preview: { monogram: 'PE', tone: 'amber', motif: 'editorial' },
  },
  {
    id: 'blistik',
    name: 'Blistik Ads & Digital Tech',
    client: 'Blistik',
    category: 'cms',
    status: 'Completed',
    summary: 'A digital agency platform with custom layouts—no page-builder bloat.',
    challenge:
      'The brand needed high-end interactive UI without relying on heavy builder plugins or fragile custom markup.',
    solution:
      'Developed a custom WordPress theme, integrated responsive components, and tuned asset delivery for fast loading.',
    impact: { value: '0', label: 'page-builder plugins' },
    deliverables: [
      'Custom WordPress theme',
      'Responsive UI components',
      'Asset performance tuning',
      'Clean custom code',
    ],
    architecture: [
      {
        label: 'Frontend',
        detail: 'Custom theme templates with responsive, interactive components.',
      },
      {
        label: 'CMS',
        detail: 'WordPress provides editorial control without page-builder dependency.',
      },
      {
        label: 'Assets',
        detail: 'Tuned delivery keeps scripts and styles lightweight.',
      },
      {
        label: 'Delivery',
        detail: 'Custom PHP replaces plugin bloat with maintainable code.',
      },
    ],
    integrations: ['WordPress', 'Custom PHP'],
    stack: ['WordPress', 'Custom PHP', 'JavaScript', 'Tailwind/CSS'],
    links: [{ label: 'blistik.com', href: 'https://blistik.com/' }],
    preview: { monogram: 'BL', tone: 'violet', motif: 'editorial' },
  },
  {
    id: 'pageone-portal',
    name: 'PageOne247 Corporate Portal',
    client: 'PageOne247',
    category: 'cms',
    status: 'Completed',
    summary: 'The agency’s corporate hub, running on the same consolidated container stack.',
    challenge:
      'Multiple containerized services needed unified routing, security, and coordinated releases.',
    solution:
      'Centralized deployment behind Nginx Proxy Manager and standardized the container runtime across the agency’s services.',
    impact: { value: '1', label: 'routing layer' },
    deliverables: [
      'Unified proxy routing',
      'Containerized deployment',
      'SSL coordination',
      'Release standardization',
    ],
    architecture: [
      {
        label: 'Edge',
        detail: 'Nginx Proxy Manager provides one routing layer for agency services.',
      },
      {
        label: 'Runtime',
        detail: 'Docker Compose standardizes application environments.',
      },
      {
        label: 'Security',
        detail: 'TLS and DNS changes are coordinated centrally.',
      },
      {
        label: 'Delivery',
        detail: 'Shared release conventions keep client deployments predictable.',
      },
    ],
    integrations: ['Docker', 'Nginx Proxy Manager', 'DigitalOcean'],
    stack: ['WordPress', 'Docker', 'Nginx Proxy Manager', 'DigitalOcean'],
    links: [{ label: 'pageone247.com', href: 'https://pageone247.com/' }],
    preview: { monogram: 'P1', tone: 'blue', motif: 'editorial' },
  },
  {
    id: 'enterprise-clients',
    name: 'Enterprise Client Solutions',
    client: 'Multi-client portfolio',
    category: 'cms',
    status: 'Completed',
    summary:
      'Custom-coded WordPress deployments, directories, and performance-tuned regional sites.',
    challenge:
      'Client sites faced speed degradation, plugin bloat, and fragmented security across different hosting providers.',
    solution:
      'Executed zero-downtime migrations, cleaned custom PHP codebases, hardened cPanel and WordPress, and automated SSL.',
    impact: { value: '0', label: 'downtime migrations' },
    deliverables: [
      'Zero-downtime migrations',
      'PHP codebase cleanup',
      'Security hardening',
      'Automated SSL',
    ],
    architecture: [
      {
        label: 'Migration',
        detail: 'DNS and hosting moves staged to avoid downtime.',
      },
      {
        label: 'Application',
        detail: 'Legacy PHP cleaned and right-sized for each client.',
      },
      {
        label: 'Security',
        detail: 'cPanel and WordPress hardening closes common exposure paths.',
      },
      {
        label: 'TLS',
        detail: 'SSL issuance and renewal automated across hosts.',
      },
    ],
    integrations: ['cPanel', 'Cloudflare', 'MySQL', "Let's Encrypt"],
    stack: ['WordPress', 'PHP', 'MySQL', 'cPanel', 'SSL / DNS Management'],
    links: [
      { label: 'databasy.io', href: 'https://databasy.io/' },
      { label: 'glitteratiperformanceco.com', href: 'https://glitteratiperformanceco.com/' },
      { label: 'princeig.com.au', href: 'https://princeig.com.au/' },
      { label: 'globalspec.com.au', href: 'https://globalspec.com.au/' },
    ],
    preview: { monogram: 'EC', tone: 'emerald', motif: 'editorial' },
  },
  {
    id: 'databasy-mothership',
    name: 'Databasy Mothership',
    client: 'Databasy · Internal product',
    category: 'web-apps',
    status: 'In Progress',
    summary:
      'Real-time collaborative CRM and workspace platform built with Laravel 13 and Nuxt 4, broadcasting live entity updates across team tabs via Laravel Reverb WebSockets without requiring page refreshes.',
    challenge:
      'Team members working across separate browser tabs lost shared state, and real-time updates risked blocking database writes or leaking data to unauthorized users.',
    solution:
      'Built a Laravel 13 and Nuxt 4 CRM/workspace platform with a single `WorkspaceEntityChanged` event, a centralized `useRealtimeSync` client layer, Sanctum-scoped private channels, and best-effort broadcasting that keeps database transactions as the source of truth.',
    impact: { value: 'Real-time', label: 'team-wide sync' },
    deliverables: [
      'Real-time CRM and workspace UI',
      'WorkspaceEntityChanged broadcast contract',
      'Centralized useRealtimeSync client layer',
      'Sanctum private channel authorization',
      'Docker Compose and Nginx deployment',
    ],
    architecture: [
      {
        label: 'Realtime',
        detail: 'Laravel Reverb broadcasts entity changes to scoped team channels.',
      },
      {
        label: 'Client',
        detail: 'Nuxt 4 synchronizes accounts, leads, tasks, messages, workspaces, and memberships through useRealtimeSync.',
      },
      {
        label: 'Security',
        detail: 'Laravel Sanctum authorizes private channels by workspace and conversation.',
      },
      {
        label: 'Delivery',
        detail: 'Docker Compose and Nginx support local development and production builds.',
      },
    ],
    integrations: ['Laravel Sanctum', 'Laravel Reverb', 'MySQL', 'Docker Compose', 'Nginx'],
    stack: [
      'Laravel 13',
      'Laravel Reverb',
      'Nuxt 4',
      'TypeScript',
      'Tailwind CSS',
      'MySQL',
      'Docker',
      'Nginx',
    ],
    links: [],
    preview: { monogram: 'DB', tone: 'violet', motif: 'dashboard' },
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
    title: 'Joined PageOne247 across product and operations',
    org: 'PageOne247',
    summary:
      'Began shipping Laravel, Nuxt, and WordPress systems while owning the infrastructure they run on.',
    icon: 'foundation',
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
    metric: { value: '0', label: 'downtime releases' },
    icon: 'reliability',
  },
  {
    id: 'payments',
    phase: 'Payments',
    title: 'Shipped real-time payment verification',
    summary:
      'Implemented reliable payment verification, checkout flows, and live transaction checks across Fighter Hive, TFW9s, and Custom Guitar Books, alongside safer release and update prompts.',
    metric: { value: 'Live', label: 'transaction checks' },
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
    metric: { value: '40%', label: 'faster loads' },
    icon: 'performance',
  },
  {
    id: 'seo-indexing',
    phase: 'SEO & INDEXING',
    title: 'Ranked client sites on Google through SEO & indexing',
    summary:
      'Improved search discoverability and indexing across client sites including thedrumhq.com.au, tfw9s.com.au, and customguitarbooks.com by refining metadata and site structure, submitting XML sitemaps, inspecting URLs in Google Search Console, and optimizing page performance.',
    metric: {
      value: 'thedrumhq.com.au · tfw9s.com.au · customguitarbooks.com',
      label: 'indexed domains',
    },
    icon: 'seo',
  },
]

export const techCategories: TechCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    description: 'Interfaces that stay fast as they grow.',
    icon: 'frontend',
    items: ['Nuxt.js', 'Vue.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Core Web Vitals', 'HTML', 'CSS', 'Bootstrap', 'SEO'],
  },
  {
    id: 'backend',
    label: 'Backend & Data',
    description: 'APIs and schemas built for real workloads.',
    icon: 'backend',
    items: ['Laravel', 'PHP', 'MySQL', 'REST APIs', 'SQL Optimization', 'Socket.IO', 'Node', 'Express', 'Python', 'Flask'],
  },
  {
    id: 'cloud',
    label: 'DevOps & Cloud',
    description: 'Boring, observable infrastructure.',
    icon: 'cloud',
    items: [
      'Docker',
      'Docker Compose',
      'Nginx',
      'Nginx Proxy Manager',
      'DigitalOcean',
      'Linux',
      'HostGator',
      'Bash',
      'Cloudflare',
      "Let's Encrypt Auto-SSL",
      'Kubernetes',
    ],
  },
  {
    id: 'payments',
    label: 'Payments & Analytics',
    description: 'Revenue paths, measured end to end.',
    icon: 'payments',
    items: [
      'Stripe',
      'Square',
      'Afterpay',
      'PayPal',
      'e-path Integration',
      'WooCommerce',
      'Payment Webhooks',
      'Conversion Tracking',
      'Google Search Console',
      'Meta Pixel',
      'TikTok Pixel',
    ],
  },
  {
    id: 'automation',
    label: 'Automation & Workflows',
    description: 'Connected tools that eliminate manual ops.',
    icon: 'automation',
    items: ['Zapier', 'n8n', 'HubSpot', 'monday.com'],
  },
]

export const stackNote: StackNote = {
  label: 'Currently deepening',
  items: ['Kubernetes', 'AI-assisted development'],
}

export const contactScopes: ContactScope[] = [
  { id: 'web-app', label: 'Web App', hint: 'Custom platform or product' },
  { id: 'ecommerce', label: 'E-Commerce', hint: 'Storefront or payments' },
  { id: 'devops', label: 'DevOps / Audit', hint: 'Infrastructure & performance' },
  { id: 'wordpress', label: 'WordPress', hint: 'CMS build or rescue' },
]
