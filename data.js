/**
 * Single Source of Truth — Ezhilarasan Udayakumar Portfolio Data
 * Lead Technologist · Fintech, Backend & Full-Stack Systems (10 Years)
 * Edit this file directly to update any profile, project, or resume entry.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: 'Ezhilarasan Udayakumar',
    shortName: 'Ezhilarasan U',
    monogram: 'EU',
    role: 'Lead Technologist · Fintech, Backend & Full-Stack Engineer',
    company: 'TOCODE TECHNOLOGIES PRIVATE LIMITED',
    brand: 'ezsnapps',
    experienceYears: '10 Years (Jan 2017 – Present)',
    location: 'Chennai, Tamil Nadu, India',
    timezone: 'Asia/Kolkata',
    availability: 'Chennai, Tamil Nadu, India · Lead Technologist / Senior Software Engineering Roles',
    phone: '+91 8489520653',
    email: 'nec0914014@gmail.com',
    brandEmail: 'contact@ezsnapps.in',
    website: 'https://ezsnapps.in',
    github: 'https://github.com/ezhil-u',
    githubHandle: 'ezhil-u',
    linkedin: 'https://www.linkedin.com/in/ezhil-u/',
    leetcode: 'https://leetcode.com/u/ezhil-u/',
    summary:
      'Lead Technologist and Full-Stack Developer with 10 years in fintech architecting and scaling AI-powered banking platforms from zero to 600,000+ onboarded customers — alongside building the independent ezsnapps product suite.'
  },

  metrics: [
    { value: '10', label: 'YEARS IN FINTECH', note: 'Jan 2017 – Present · TOCODE TECHNOLOGIES' },
    { value: '600K+', label: 'CUSTOMERS ONBOARDED', note: 'Digid Digital Onboarding & Video KYC' },
    { value: '99.9%', label: 'PRODUCTION UPTIME', note: 'AWS EC2 · NGINX · Load Balancers' },
    { value: '~30%', label: 'FRAUD REDUCTION', note: 'Integrated verification & liveness flows' }
  ],

  enterpriseProjects: [
    {
      id: 'digid',
      index: 'E01',
      name: 'Digid — Digital Onboarding & Video KYC',
      category: 'enterprise',
      categoryLabel: 'FINTECH · CORE BANKING · KYC',
      accent: '#e8204f',
      status: '2020 — PRESENT',
      url: 'https://digid.ai/',
      image: 'assets/product-digid.svg',
      summary:
        'Enterprise Video KYC & AI identity verification platform scaled to 600,000+ banking customers with 99.9% uptime on AWS and core Finacle integration.',
      metric: '600K+ USERS · 99.9% UPTIME',
      role: 'Lead Technologist & Systems Architect (TOCODE TECHNOLOGIES PRIVATE LIMITED)',
      stack: [
        'Python',
        'FastAPI',
        'Django',
        'Celery',
        'Angular',
        'MySQL',
        'SQLAlchemy',
        'MTCNN',
        'MMOCR / DocTR',
        'YOLOv5 / CycleGAN',
        'SOAP (Zeep)',
        'AWS · NGINX · Docker'
      ],
      description:
        'Architected and led development of a comprehensive digital banking onboarding platform featuring Video KYC, multi-layered AI identity verification, core Finacle banking integrations, and enterprise-grade encryption.',
      problem:
        'Manual banking onboarding caused drop-offs and fraud exposure, while heavy AI model files triggered runtime memory overloads and legacy OCR (Pytesseract) struggled with real-world documents.',
      solution:
        'Replaced Pytesseract with MMOCR + DocTR, introduced Celery sequential queues for stable AI inference, integrated Finacle CRM/CORE/SVS APIs via FastAPI + SOAP microservices, added LDAP/2FA/E2EE, refactored duplicated Django ORM into reusable OOP layers, and shipped correlation-ID logging saving 48 hours per application in debugging.',
      features: [
        'Face matching service integration using MTCNN & liveness/fraud detection flows',
        'Document OCR upgraded using open-source libraries (DocTR, Surya OCR, MMOCR)',
        'Hand-gesture OTP verification implemented using MediaPipe',
        'Assisted in integrating signature verification modules into production APIs',
        'Finacle API client plugins: CRM (CIF), CORE (savings), SVS (signature/photo) via FastAPI + SOAP UI',
        'Enterprise security: LDAP, Two-Factor Authentication (2FA), and end-to-end payload/URL encryption',
        'Celery sequential task processing eliminating AI model runtime memory overload',
        'Application-ID structured logging cutting debugging time by an estimated 48 hrs/application'
      ],
      impact: [
        { value: '600K+', label: 'Banking customers' },
        { value: '99.9%', label: 'AWS uptime' },
        { value: '~30%', label: 'Est. fraud reduction' },
        { value: '48h', label: 'Debug saved / app' }
      ]
    },
    {
      id: 'botwit',
      index: 'E02',
      name: 'Botwit.ai — AI Omni-Channel Platform',
      category: 'enterprise',
      categoryLabel: 'AI AUTOMATION · SAAS',
      accent: '#4f46e5',
      status: '2024',
      url: 'https://www.linkedin.com/in/ezhil-u/',
      image: 'assets/product-botwit.svg',
      summary:
        'AI-driven omni-channel chatbot engine (Nudge Bot) automating loan applications and payments across Email, SMS, and WhatsApp with no-code flow scripting.',
      metric: '4 VERTICALS · OMNI-CHANNEL',
      role: 'Lead Technologist (TOCODE TECHNOLOGIES PRIVATE LIMITED)',
      stack: ['FastAPI', 'SQLModel', 'PostgreSQL', 'SQLite', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
      description:
        'Designed and managed AI-driven conversational automation and omni-channel customer engagement workflows empowering non-technical business teams to author and ship flows rapidly.',
      problem:
        'Enterprise teams relied heavily on engineers to wire up repetitive loan, payment, and notification journeys across disconnected communication channels.',
      solution:
        'Built a unified FastAPI + SQLModel integration framework with an autonomous no-code flow builder, omni-channel delivery (Email, SMS, WhatsApp), and ready-made industry script libraries for Banking, Insurance, Healthcare, and Energy & Utility.',
      features: [
        'Nudge Bot omni-channel orchestration across Email, SMS, and WhatsApp',
        'Integration framework automating complex business tasks including loan applications and payments',
        'Rapid no-code script builder enabling business users to manage flows autonomously',
        'Pre-defined vertical script library for Banking, Insurance, Healthcare, and Energy & Utility'
      ],
      impact: [
        { value: '03', label: 'Core channels' },
        { value: '04', label: 'Industry verticals' },
        { value: 'No-Code', label: 'Flow authoring' },
        { value: '2024', label: 'Production launch' }
      ]
    },
    {
      id: 'aiwise',
      index: 'E03',
      name: 'aiWise — AI Personal Finance Assistant',
      category: 'enterprise',
      categoryLabel: 'WEB & MOBILE · FINTECH',
      accent: '#00a873',
      status: '2019 — 2020',
      url: 'https://www.linkedin.com/in/ezhil-u/',
      image: 'assets/product-aiwise.svg',
      summary:
        'Full-stack web and mobile finance app featuring AI expense categorization, PDF bank statement summarizer, and personalized iWish savings goal tracking.',
      metric: 'WEB + MOBILE · UI LEAD',
      role: 'Full-Stack & UI Lead (TOCODE TECHNOLOGIES PRIVATE LIMITED)',
      stack: ['Ionic', 'Angular', 'Django', 'Python', 'MySQL', 'PDF Parsing', 'Categorization AI'],
      description:
        'Delivered both mobile (Ionic/Angular) and backend (Django/Python/MySQL) engineering alongside leading overall UI architecture for a customer-facing personal finance assistant.',
      problem:
        'Consumers struggled to understand spending patterns hidden inside dense PDF bank statements and lacked motivating visual savings targets.',
      solution:
        'Developed a PDF reader and automated bank statement summarizer backed by AI expense categorization, plus iWish goal-tracking workflows with a cohesive mobile-first interface.',
      features: [
        'PDF reader and bank statement parser (Camelot / PDF parsing) with baseline transaction categorization',
        'Integrated Random Forest + one-hot encoding pipeline for expense summaries',
        'iWish goal tracking allowing users to set and hit personalized financial targets',
        'Led end-to-end UI development across Ionic mobile and Angular web clients'
      ],
      impact: [
        { value: 'Web+Mob', label: 'Cross-platform' },
        { value: '1-Click', label: 'Expense overview' },
        { value: 'iWish', label: 'Goal tracking' },
        { value: 'UI Lead', label: 'Design ownership' }
      ]
    },
    {
      id: 'accountable',
      index: 'E04',
      name: 'Accountable — SME Financial & GST Suite',
      category: 'enterprise',
      categoryLabel: 'SME ERP · COMPLIANCE',
      accent: '#3568c9',
      status: '2017 — 2019',
      url: 'https://www.getaccountable.ae/',
      image: 'assets/product-accountable.svg',
      summary:
        'End-to-end SME accounting suite covering inventory, quotes, invoicing, expenses, payroll, granular RBAC, and one-click GST / e-Waybill compliance.',
      metric: '90+ HRS GST SAVED',
      role: 'Senior Developer (TOCODE TECHNOLOGIES PRIVATE LIMITED)',
      stack: ['PHP', 'CodeIgniter', 'MySQL', 'JavaScript', 'jQuery', 'HTML5', 'CSS3', 'GST & e-Waybill APIs'],
      description:
        'Built core financial management modules automating daily accounting, billing, inventory, payroll, and statutory tax compliance for small and medium enterprises.',
      problem:
        'SMEs spent dozens of hours manually preparing tax invoices, calculating GST, generating e-waybills, and managing uncontrolled user access across finance modules.',
      solution:
        'Engineered integrated GST and e-waybill APIs with an automated GST invoice calculator alongside a fine-grained three-layer RBAC engine (group, screen/action, and process-level access).',
      features: [
        'Real-time inventory management, quotes, invoicing, expenses, payroll, and e-waybills',
        'Integrated GST and e-Waybill APIs enabling one-click statutory compliance',
        'Automated GST invoice calculator reducing manual filing work by 90+ hours',
        'Granular RBAC covering user groups, screen/action permissions, and authorized processes'
      ],
      impact: [
        { value: '90+ hrs', label: 'Manual GST saved' },
        { value: 'RBAC', label: '3-tier permissions' },
        { value: '6+', label: 'Core SME modules' },
        { value: '1-Click', label: 'Tax compliance' }
      ]
    }
  ],

  highlights: [
    {
      index: '01',
      title: 'Applied OCR & ML library integration',
      description:
        'Hands-on integrating open-source packages into production FastAPI/Django APIs — fraud & liveness detection, face matching (MTCNN), hand-gesture OTP (MediaPipe), OCR (DocTR, Surya OCR, MMOCR), and PDF parsing (Camelot).'
    },
    {
      index: '02',
      title: 'Core banking & API integration',
      description:
        'Engineered resilient FastAPI microservices and SOAP (Zeep) connectors across critical Finacle APIs (CRM/CIF, CORE savings, SVS signatures), GST/e-Waybill compliance APIs, and omni-channel messaging gateways.'
    },
    {
      index: '03',
      title: 'Enterprise security & compliance',
      description:
        'Hardened production banking systems with LDAP directory authentication, Two-Factor Authentication (2FA), end-to-end payload/request/URL encryption, JWT, cryptography, and granular three-layer RBAC.'
    },
    {
      index: '04',
      title: 'Scale, reliability & Celery queues',
      description:
        'Eliminated severe AI model runtime memory overloads using Celery sequential task processing and architected AWS EC2 + NGINX + Load Balancer deployments sustaining 99.9% uptime across 600,000+ onboarded users.'
    },
    {
      index: '05',
      title: 'Observability & OOP refactoring',
      description:
        'Introduced application-ID correlation logging with tuned debug/info/error tiers saving ~48 hrs per application in root-cause debugging, and refactored duplicated Django ORM code into reusable OOP building blocks.'
    },
    {
      index: '06',
      title: 'Full-lifecycle leadership & product craft',
      description:
        'Leading cross-functional teams from architecture through production deployment at TOCODE TECHNOLOGIES PRIVATE LIMITED, while independently designing, shipping, and maintaining 8 live web applications under ezsnapps.in.'
    }
  ],

  categories: [
    { id: 'all', label: 'ALL (09)' },
    { id: 'platform', label: 'PLATFORM' },
    { id: 'business', label: 'SAAS & FINANCE' },
    { id: 'ai-docs', label: 'OCR & DOCUMENTS' },
    { id: 'creator', label: 'CREATOR & EDTECH' }
  ],

  projects: [
    {
      id: 'ezsn-platform',
      index: '01',
      name: 'ezsnapps Platform',
      category: 'platform',
      categoryLabel: 'MULTI-PRODUCT PLATFORM',
      accent: '#e8204f',
      status: 'FLAGSHIP',
      url: 'https://ezsnapps.in',
      repoUrl: 'https://github.com/Ezhilarasan14/ezsn-landing-page',
      image: 'assets/product-platform.svg',
      summary:
        'Centralized, typed marketing & product platform serving all 8 ezsnapps apps from a single codebase.',
      metric: '8 APPS · 1 CODEBASE',
      role: 'Architect & Lead Engineer',
      stack: ['Vue 3', 'TypeScript', 'Vite', 'Vue Router', 'Tailwind CSS', 'Unhead SEO', 'Vitest'],
      description:
        'Engineered a single, strictly typed Vue 3 + TypeScript platform powering the entire ezsnapps brand. Instead of duplicating sites for every product, all content resolves dynamically from centralized configuration registries with automated Nginx/Apache SPA deployment.',
      problem:
        'Launching multiple focused SaaS products usually leads to duplicated landing pages, inconsistent SEO, and brittle updates across separate repositories.',
      solution:
        'Built typed registries (products.ts, site.ts), reusable page templates (features, pricing, FAQ, blog), dynamic JSON-LD schemas, centralized .env configuration, and Vitest verification.',
      features: [
        'Centralized typed product registry with zero hardcoded landing pages',
        'Reusable dynamic templates for product pages, features, pricing, FAQs, and blogs',
        'Dynamic OpenGraph, canonical URLs, and JSON-LD structured data per page',
        'Centralized .env configuration with custom Vite envPrefix and rsync deploy script',
        'Automated Vitest unit tests covering routing helpers and registry integrity'
      ],
      impact: [
        { value: '08', label: 'Unified products' },
        { value: '01', label: 'Single codebase' },
        { value: '16', label: 'Guides & articles' },
        { value: '0', label: 'Duplicated apps' }
      ]
    },
    {
      id: 'books',
      index: '02',
      name: 'Bookkeeping',
      category: 'business',
      categoryLabel: 'SAAS & FINANCE',
      accent: '#4f46e5',
      status: 'POPULAR',
      url: 'https://books.ezsnapps.in',
      image: 'assets/product-books.svg',
      summary:
        'Smart invoicing, expense tracking, bank reconciliation, and automated GST/VAT tax reporting.',
      metric: '12 DAYS FASTER PAY',
      role: 'Founder & Product Engineer',
      stack: ['Web App', 'Invoicing Engine', 'Tax Reports', 'PDF/Excel Export', 'Bank Reconciliation'],
      description:
        'Designed for freelancers, consultants, and small agencies to simplify financial workflows. Create branded invoices, automate recurring billing reminders, capture expense receipts, reconcile bank statements, and generate instant accountant-ready P&L and tax summaries.',
      problem:
        'Small businesses spend hours each month creating manual PDF invoices, chasing late payments, and scrambling to reconcile transactions at year-end.',
      solution:
        'Structured reusable invoice templates with automated payment reminder sequences, rule-based bank statement matching with duplicate detection, and one-click GST/VAT/sales tax exports.',
      features: [
        'Custom branded invoices, estimates, recurring billing, and payment reminders',
        'Expense receipt capture with vendor categorization and audit trails',
        'One-click Profit & Loss, Balance Sheets, and GST/VAT tax summaries',
        'Rule-based bank statement reconciliation with duplicate detection',
        'Accountant-ready Excel and PDF export pipelines'
      ],
      impact: [
        { value: '70%', label: 'Less billing admin' },
        { value: '12 Days', label: 'Faster payments' },
        { value: '0%', label: 'Transaction cuts' },
        { value: 'PDF', label: 'Tax-ready exports' }
      ]
    },
    {
      id: 'ocr',
      index: '03',
      name: 'OCR Engine',
      category: 'ai-docs',
      categoryLabel: 'AI & DOCUMENTS',
      accent: '#0ea5e9',
      status: 'LIVE',
      url: 'http://ocr.ezsnapps.in',
      image: 'assets/product-ocr.svg',
      summary:
        'Sub-second document parsing & MRZ extraction for National IDs, Passports, and Invoices via REST API.',
      metric: '99.2% · 400MS',
      role: 'Founder & Product Engineer',
      stack: ['Document AI', 'REST API', 'MRZ Parsing', 'Table Extraction', 'Webhooks', 'JSON'],
      description:
        'Eliminates manual data entry for KYC verification and accounts payable teams. Upload JPG, PNG, or multi-page PDF documents and receive clean, validated, structured JSON payloads in milliseconds.',
      problem:
        'Manual transcription of identity documents and multi-line vendor invoices is slow, expensive, and suffers high error rates during customer onboarding.',
      solution:
        'Automated layout analysis separating tables, key-value pairs, barcodes, and MRZ zones—validating format checksums before returning structured JSON via dashboard or REST API.',
      features: [
        'Machine Readable Zone (MRZ) decoding and tamper detection for IDs/Passports',
        'Multi-line invoice table parsing with currency and date normalization',
        'Sub-second developer REST API with batch processing support',
        'Webhook notifications for automated document ingestion pipelines'
      ],
      impact: [
        { value: '99.2%', label: 'Extraction accuracy' },
        { value: '400ms', label: 'Avg parse latency' },
        { value: '50/mo', label: 'Free scan tier' },
        { value: 'API', label: 'Webhooks ready' }
      ]
    },
    {
      id: 'appointment',
      index: '04',
      name: 'Appointment',
      category: 'business',
      categoryLabel: 'SCHEDULING SAAS',
      accent: '#3568c9',
      status: 'POPULAR',
      url: 'https://appointment.ezsnapps.in',
      image: 'assets/product-appointment.svg',
      summary:
        'Online booking pages with two-way Google Calendar sync and automated SMS/Email reminders.',
      metric: '90% FEWER NO-SHOWS',
      role: 'Founder & Product Engineer',
      stack: ['Booking Engine', 'Google Calendar API', 'SMS & Email Alerts', 'Multi-Staff Sync'],
      description:
        'Streamlines client scheduling for consultants, coaches, salons, and clinics. Share a custom booking link, configure buffer times and service durations, and prevent double bookings with real-time calendar synchronization.',
      problem:
        'Service professionals waste hours playing phone tag to negotiate open slots and lose revenue from missed appointments.',
      solution:
        'Custom self-serve booking pages connected two-way to Google Calendar, paired with scheduled email, SMS, and WhatsApp reminders plus one-click rescheduling links.',
      features: [
        'Branded booking URLs with flexible availability windows and buffer times',
        'Real-time two-way Google Calendar sync preventing double bookings',
        'Automated email, SMS, and WhatsApp confirmation & reminder schedules',
        'Team/staff calendar pooling and custom client intake forms'
      ],
      impact: [
        { value: '4h/wk', label: 'Time saved weekly' },
        { value: '90%', label: 'No-show reduction' },
        { value: '2-Way', label: 'Calendar sync' },
        { value: '24/7', label: 'Self-serve booking' }
      ]
    },
    {
      id: 'pdf',
      index: '05',
      name: 'PDF Editor',
      category: 'ai-docs',
      categoryLabel: 'DOCUMENT SUITE',
      accent: '#e8204f',
      status: 'NEW',
      url: 'https://pdf.ezsnapps.in',
      image: 'assets/product-pdf.svg',
      summary:
        'Browser-native PDF editor for text edits, annotations, e-signatures, merge/split, and compression.',
      metric: '100% CLIENT-SIDE',
      role: 'Founder & Product Engineer',
      stack: ['Browser Memory', 'Client-Side PDF', 'Canvas Annotations', 'E-Signatures', 'Zero Upload'],
      description:
        'Desktop-class document editing directly inside the web browser without requiring installs or uploading sensitive contracts to third-party servers. Annotate, redact, sign, reorder, merge, compress, and convert documents instantaneously.',
      problem:
        'Teams handling contracts and financial statements must either install bloated desktop suites or upload confidential PDFs to untrusted online servers.',
      solution:
        'Built a zero-installation browser suite executing document rendering and manipulation locally in memory, preserving 100% privacy while enabling instant exports without watermarks.',
      features: [
        'Direct text annotation, highlighting, redaction, stamps, and freehand drawing',
        'Interactive form filling with saved electronic signatures and audit seals',
        'Visual drag-and-drop page reordering, merging, splitting, and extraction',
        'Smart compression plus Word (DOCX), Excel (XLSX), and image conversions'
      ],
      impact: [
        { value: '100%', label: 'Local browser privacy' },
        { value: '0 MB', label: 'Desktop download' },
        { value: '10h/mo', label: 'Admin time saved' },
        { value: 'No WM', label: 'Clean exports' }
      ]
    },
    {
      id: 'story',
      index: '06',
      name: 'Scriptwriter',
      category: 'creator',
      categoryLabel: 'AI & CREATIVE TOOLS',
      accent: '#d97700',
      status: 'LIVE',
      url: 'https://story.ezsnapps.in',
      image: 'assets/product-story.svg',
      summary:
        'AI scene generator, podcast/reel templates, corkboard planner, and clean PDF/Markdown exports.',
      metric: '2.5× DRAFT SPEED',
      role: 'Founder & Product Engineer',
      stack: ['AI Scene Prompts', 'Screenplay Formatter', 'Markdown', 'PDF / Fountain Export', 'Offline Support'],
      description:
        'Helps screenwriters, podcasters, and video essayists move from blank page to production-ready script. Includes keyboard-driven formatting, three-act beat pacing, visual corkboards, and teleprompter scroll mode.',
      problem:
        'Manual screenplay formatting rules and unstructured research notes break creative flow and slow draft completion.',
      solution:
        'Automated Tab/Enter element transitions paired with AI-assisted scene outlining, dual-column podcast/reel templates, and one-click export to industry-standard PDF, Markdown, and Fountain.',
      features: [
        'AI scene beat generator with character voice consistency suggestions',
        'Specialized templates for screenplays, podcasts, YouTube essays, and reels',
        'Visual corkboard planner and teleprompter-optimized scroll view',
        'Clean export to production PDF, Markdown, and Fountain formats'
      ],
      impact: [
        { value: '2.5×', label: 'Faster drafting' },
        { value: '40%', label: 'Faster completion' },
        { value: '03', label: 'Export formats' },
        { value: 'Offline', label: 'Writing mode' }
      ]
    },
    {
      id: 'fitness',
      index: '07',
      name: 'Fitness',
      category: 'creator',
      categoryLabel: 'HEALTH & WELLNESS',
      accent: '#00a873',
      status: 'LIVE',
      url: 'http://gym.ezsnapps.in',
      image: 'assets/product-fitness.svg',
      summary:
        'Personalized Yoga, HIIT, and strength training plans with calorie, rep, and streak tracking.',
      metric: '100+ ROUTINES',
      role: 'Founder & Product Engineer',
      stack: ['Workout Plans', 'Interval Timers', 'Calorie Tracker', 'Progress Analytics', 'Habit Streaks'],
      description:
        'Simplifies daily fitness tracking for both busy professionals and strength athletes. Combines guided exercise routines with one-tap set/rep logging, Tabata/HIIT interval timers, and visual calorie expenditure summaries.',
      problem:
        'Complex gym apps overwhelm users while manual notes cause forgotten weights, inconsistent routines, and stalled progress.',
      solution:
        'Focused daily plans matched to available equipment and goals, featuring progressive overload logging, automatic streak reinforcement, and clean weekly analytics.',
      features: [
        'Personalized daily plans across Yoga, HIIT cardio, and strength training',
        'Built-in interval timers for Tabata and circuit training',
        'One-tap weight/rep logger supporting progressive overload tracking',
        'Active calorie expenditure charts, macro logging, and streak milestones'
      ],
      impact: [
        { value: '100+', label: 'Guided routines' },
        { value: '3×', label: 'Higher consistency' },
        { value: '03', label: 'Training modes' },
        { value: 'Free', label: 'Core tracker tier' }
      ]
    },
    {
      id: 'quiz',
      index: '08',
      name: 'Quiz',
      category: 'creator',
      categoryLabel: 'EDTECH & ASSESSMENTS',
      accent: '#059669',
      status: 'LIVE',
      url: 'https://quiz.ezsnapps.in',
      image: 'assets/product-quiz.svg',
      summary:
        'Interactive assessments with LaTeX/code questions, timed integrity controls, and QR certificates.',
      metric: '92% COMPLETION',
      role: 'Founder & Product Engineer',
      stack: ['Quiz Builder', 'CSV Bulk Import', 'LaTeX & Code', 'Exam Integrity', 'QR PDF Certificates'],
      description:
        'Enables educators, coaches, and corporate L&D teams to build interactive tests, certification exams, and instant-grading assessments with automated verifiable completion certificates.',
      problem:
        'Manual grading takes educators hours each week, while basic online forms lack timed exam integrity controls or verifiable credentials.',
      solution:
        'Multi-format question engine supporting randomized pools, per-question countdowns, window-blur detection, cohort analytics, and QR-verifiable PDF certificates issued upon passing.',
      features: [
        'Multiple-choice, fill-in-the-blank, math LaTeX, code snippet, and audio prompts',
        'Randomized question pools, countdown timers, and tab-switch integrity tracking',
        'Bulk CSV question import and single-attempt access keys',
        'Automated branded PDF certificates with unique QR verification URLs'
      ],
      impact: [
        { value: '15h/wk', label: 'Grading time saved' },
        { value: '92%', label: 'Completion rate' },
        { value: '3×', label: 'Higher engagement' },
        { value: 'QR', label: 'Verified certs' }
      ]
    },
    {
      id: 'news',
      index: '09',
      name: 'News',
      category: 'ai-docs',
      categoryLabel: 'AI INTELLIGENCE',
      accent: '#9d4cff',
      status: 'COMING SOON',
      url: 'https://news.ezsnapps.in',
      image: 'assets/product-news.svg',
      summary:
        'High-signal industry briefings and AI-summarized executive updates without clickbait noise.',
      metric: '60-SEC BRIEFS',
      role: 'Founder & Product Engineer',
      stack: ['AI Summarization', 'Custom Feeds', 'Signal Filtering', 'Daily Digest'],
      description:
        'Upcoming intelligence aggregator built for founders, engineers, and decision-makers who need concise daily signal on emerging tech, markets, and regulation rather than endless feeds.',
      problem:
        'Tracking dozens of industry publications wastes nearly an hour daily on repetitive headlines and low-signal commentary.',
      solution:
        'Tailored topic feeds distilled into 60-second executive AI summaries focusing on facts, takeaways, and practical impact.',
      features: [
        '60-second executive AI summaries highlighting key takeaways and impact',
        'Custom topic feeds tracking niche sectors, competitors, and regulations',
        'Zero-clickbait signal curation designed for morning briefings'
      ],
      impact: [
        { value: '45min', label: 'Saved daily' },
        { value: '60s', label: 'Executive brief' },
        { value: '0', label: 'Clickbait noise' },
        { value: 'Next', label: 'Waitlist active' }
      ]
    }
  ],

  stack: [
    {
      index: '01',
      title: 'Backend & Systems',
      items: ['Python (Expert)', 'FastAPI & Django', 'Flask & SQLModel', 'PHP & CodeIgniter', 'Go (Golang)', 'Rust']
    },
    {
      index: '02',
      title: 'Frontend & Mobile',
      items: ['Vue.js (Vue 3)', 'Angular & Ionic', 'TypeScript & JavaScript', 'HTML5, CSS3 & Tailwind', 'jQuery & Raw Web APIs', 'Design Systems & A11y']
    },
    {
      index: '03',
      title: 'Applied OCR & ML Integration',
      items: ['DocTR · Surya OCR · MMOCR', 'MTCNN (Face Match)', 'MediaPipe (Hand-Gesture OTP)', 'OpenCV & Camelot PDF', 'Fraud & Liveness Checks', 'Random Forest (Baseline)']
    },
    {
      index: '04',
      title: 'Cloud & DevOps',
      items: ['AWS (EC2, Load Balancer)', 'NGINX Reverse Proxy', 'Google Cloud Platform (GCP)', 'Docker Containers', 'CI/CD Pipelines', 'SSH & Zero-Downtime Deploys']
    },
    {
      index: '05',
      title: 'Databases & Caching',
      items: ['PostgreSQL', 'MySQL', 'Oracle Database', 'MongoDB', 'SQLite', 'Redis & SQLAlchemy']
    },
    {
      index: '06',
      title: 'Security & Auth',
      items: ['End-to-End Encryption', 'LDAP Directory Auth', 'Two-Factor Auth (2FA)', 'JWT & Session Security', 'Cryptography Libraries', 'Granular 3-Tier RBAC']
    },
    {
      index: '07',
      title: 'Banking & Messaging',
      items: ['Finacle CRM (CIF)', 'Finacle CORE (Savings)', 'Finacle SVS (Sign/Photo)', 'SOAP (Zeep) & REST APIs', 'Celery Task Queues', 'WebSockets & GST APIs']
    },
    {
      index: '08',
      title: 'Testing & Engineering',
      items: ['Pytest & Vitest', 'Loguru & Trace-ID Logging', 'System Architecture', 'OOP & Design Patterns', 'Agile Team Leadership', 'Performance Optimization']
    }
  ],

  timeline: [
    {
      period: 'OCT 2020 — PRESENT',
      title: 'Lead Technologist',
      org: 'TOCODE TECHNOLOGIES PRIVATE LIMITED · Chennai, India',
      detail:
        'Architected and led Digid (Video KYC & Digital Onboarding) scaling to 600,000+ banking customers with ~30% estimated fraud reduction and 99.9% AWS uptime. Integrated open-source verification & OCR libraries (DocTR, Surya OCR, MMOCR, MTCNN, MediaPipe), Finacle API microservices, LDAP/2FA/E2E encryption, Celery sequential queues, and Botwit.ai (2024) omni-channel automation.'
    },
    {
      period: 'JAN 2017 — OCT 2020',
      title: 'Full Stack / Senior Developer',
      org: 'TOCODE TECHNOLOGIES PRIVATE LIMITED · Chennai, India',
      detail:
        'Built aiWise (2019–2020) web & mobile finance assistant (Ionic, Angular, Django, AI categorization, PDF statement summarizer, iWish) and Accountable (2017–2019) SME ERP suite (PHP, CodeIgniter, MySQL, GST & e-Waybill APIs saving 90+ hrs of manual compliance, granular RBAC).'
    },
    {
      period: 'ONGOING',
      title: 'Founder & Product Builder',
      org: 'ezsnapps · ezsnapps.in',
      detail:
        'Independently engineered and shipped 8 live web applications (Bookkeeping, OCR, Appointment, PDF Editor, Scriptwriter, Fitness, Quiz, News) alongside a unified Vue 3 + TypeScript platform and 16 technical product guides.'
    }
  ],

  education: [
    {
      period: '2024 — 2025',
      degree: 'MBA – Systems',
      school: 'Annamalai University, Centre for Distance and Online Education (CDOE), Tamil Nadu.'
    },
    {
      period: '2017 — 2019',
      degree: 'BCA – Bachelor of Computer Applications',
      school: 'Annamalai University, Directorate of Distance Education (DDE), Tamil Nadu.'
    },
    {
      period: '2014 — 2017',
      degree: 'Diploma in Information Technology',
      school: 'Nettur Technical Training Foundation (NTTF), Bangalore.'
    }
  ],

  certifications: [
    { year: '2024', title: 'Advanced Pydantic & Data Validation', detail: 'Certified — type-safe API validation & schema engineering' },
    { year: '2024', title: 'FastAPI — The Complete Course (Beginner + Advanced)', detail: 'Certified — high-performance async Python microservices' },
    { year: 'ONGOING', title: 'Specialized Engineering Learning', detail: 'Rust Programming · Microservices in Golang · Open-source OCR & verification libraries (DocTR, Surya OCR, MMOCR, MediaPipe)' }
  ],

  guides: [
    {
      product: 'PDF EDITOR',
      title: 'Secure PDF Editing in the Browser: Why Client-Side Processing Protects Privacy',
      readTime: '5 min read',
      url: 'https://ezsnapps.in/in/pdf/blogs/browser-pdf-privacy-security'
    },
    {
      product: 'OCR ENGINE',
      title: 'Automating KYC & Identity Verification with Intelligent OCR',
      readTime: '4 min read',
      url: 'https://ezsnapps.in/in/ocr/blogs/document-automation-kyc'
    },
    {
      product: 'OCR ENGINE',
      title: 'Extracting High-Accuracy Table Data from Scanned Invoices and Receipts',
      readTime: '5 min read',
      url: 'https://ezsnapps.in/in/ocr/blogs/receipt-table-extraction'
    },
    {
      product: 'BOOKKEEPING',
      title: 'Invoice Basics: How Small Businesses Can Get Paid 2x Faster',
      readTime: '5 min read',
      url: 'https://ezsnapps.in/in/books/blogs/invoice-basics'
    },
    {
      product: 'APPOINTMENT',
      title: 'How to Eliminate Scheduling Back-and-Forth with Automated Booking Links',
      readTime: '4 min read',
      url: 'https://ezsnapps.in/in/appointment/blogs/scheduling-best-practices'
    },
    {
      product: 'QUIZ',
      title: 'Designing Online Quizzes That Actually Drive Knowledge Retention',
      readTime: '5 min read',
      url: 'https://ezsnapps.in/in/quiz/blogs/engaging-assessments-guide'
    }
  ],

  terminalSpec: `{
  "name": "Ezhilarasan Udayakumar",
  "handle": "@ezhil-u",
  "role": "Lead Technologist | Full-Stack & AI Systems Architect",
  "experience": "10 years (Jan 2017 - Present @ TOCODE TECHNOLOGIES PRIVATE LIMITED)",
  "scale": "600,000+ banking customers onboarded | 99.9% AWS uptime",
  "core_backend": ["Python", "FastAPI", "Django", "Flask", "Go", "Rust", "PHP"],
  "frontend": ["Vue.js", "Angular", "Ionic", "TypeScript", "HTML5", "CSS3"],
  "ai_ml": ["OpenCV", "PyTorch", "MTCNN", "YOLOv5", "CycleGAN", "MMOCR", "DocTR"],
  "cloud_sec": ["AWS", "NGINX", "GCP", "Docker", "LDAP", "2FA", "E2EE", "RBAC"],
  "education": ["MBA (2024-25)", "BCA (2017-19)", "Diploma IT - NTTF (2014-17)"],
  "phone": "+91 8489520653",
  "email": "nec0914014@gmail.com",
  "linkedin": "https://www.linkedin.com/in/ezhil-u/",
  "github": "https://github.com/ezhil-u",
  "leetcode": "https://leetcode.com/u/ezhil-u/"
}`
};
