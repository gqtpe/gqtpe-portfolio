import {writeFileSync} from 'node:fs'

// Mirrors the current values in src/shared/const/about.ts so the /about page
// renders identically once it reads from Sanity. Edit later in the Studio.
const doc = {
  "_id": "aboutInfo",
  "_type": "aboutInfo",
  "hero": "i'm Nursain Temirtas",
  "subtitles": [
    "Full-stack developer (Software Engineer) with a focus on frontend.",
    " Stack: Vue 3, Nuxt, React, TypeScript, Python/FastAPI, Node.js, Laravel, PostgreSQL.",
    "I have built production products from scratch:",
    " an online academy website on Nuxt SSR and an ecosystem admin panel of almost 100k lines of code.",
    "I learn fast: I came from frontend, then mastered backend with FastAPI",
    " and now solely maintain a service with payments and 1C and LMS integrations.",
    " I own the result: I take tasks to production, fix bugs myself",
    "and don't wait for someone else to pick them up.",
    "I pay attention to security (OAuth2, JWT, RBAC) and testing.",
    " I use AI systematically in my work: Claude Code, agents, MCP,",
    "and I write skills for the team."
  ],
  "experience": [
    {
      "_key": "exp-0",
      "_type": "timelineItem",
      "title": "SaaS Platform (NDA)",
      "period": "May 2025 - Present",
      "body": "Full-stack Developer\n• Microservice ecosystem for accountants (~5M users a year): Vue 3, Nuxt 4, TypeScript, Python/FastAPI, PostgreSQL, Redis, Celery, gRPC, Docker\n• Online academy frontend (Nuxt 4 SSR), from scratch as the sole developer: catalog, cart with promo codes, card and invoice payments, user account, ~420 Vitest tests\n• Online academy backend (FastAPI), solely maintaining: 171 endpoints, promotions, checkout, idempotent payments, 1C and LMS integrations, 649 pytest tests\n• Ecosystem admin panel (Vue 3 + TypeScript) from scratch: 86 pages, 7 feature modules, JWT auth, typed RBAC, ~3,900 tests\n• SSO frontend: OTP sign-in, registration, password recovery, CSRF and open-redirect protection"
    },
    {
      "_key": "exp-1",
      "_type": "timelineItem",
      "title": "Freelance / Subcontract",
      "period": "Apr 2025 - Present",
      "body": "Full-stack Developer\n• B2B real estate platform (Laravel, React + Inertia SSR, PostgreSQL/PostGIS): entire frontend, faceted search with maps, Stripe plans, step-by-step object editor, LLM price-list import UI\n• Omvo, AI sales assistant SaaS for WhatsApp (NestJS, React, MobX): storefront, product admin, transactional email\n• Media website (Next.js, headless WordPress): email, Google and Facebook OAuth authentication, landing page\n• Kids products catalog (Vue 3 + Supabase): built solo from scratch, admin CRUD, Vercel deploy"
    },
    {
      "_key": "exp-2",
      "_type": "timelineItem",
      "title": "Cargo 108 / OV Digital",
      "period": "Dec 2024 - Apr 2025",
      "body": "Frontend Developer\n• Cargo 108: migrated the logistics app from legacy code to a Vue 3 + TypeScript SPA\n• OV Digital: landing pages with React + GSAP, Core Web Vitals optimization (PageSpeed 90+)\n• Deployed an SMTP server with DKIM/SPF for email delivery"
    }
  ],
  "education": [
    {
      "_key": "edu-0",
      "_type": "timelineItem",
      "title": "NKZU",
      "period": "sep. 2022 - may. 2026",
      "body": "Bachelor’s degree in Information and Communication Technologies.\nGPA:3.2\n Gained expertise in engineering and computational mathematics with a specialization in computation, focusing on numerical methods, optimization algorithms, data analysis, and mathematical modeling, alongside a strong foundation in networking basics (OSI model, routing, switching), low-level programming fundamentals (C and Assembly basics), and higher mathematics including linear algebra, calculus, probability, and statistics."
    },
    {
      "_key": "edu-1",
      "_type": "timelineItem",
      "title": "javascript.ninja",
      "period": "2025",
      "body": "Effective TypeScript course (Fullstack track)."
    },
    {
      "_key": "edu-2",
      "_type": "timelineItem",
      "title": "Ulbi TV",
      "period": "2023",
      "body": "Advanced Frontend course."
    },
    {
      "_key": "edu-3",
      "_type": "timelineItem",
      "title": "IT-Incubator",
      "period": "2021 — 2022",
      "body": "Frontend Developer course. Built SPAs with React, TypeScript, and Redux Toolkit; REST API integration, unit testing, and Git-based team workflow."
    }
  ],
  "languages": [
    {
      "_key": "lang-0",
      "_type": "language",
      "name": "Kazakh",
      "level": "Native",
      "value": 100
    },
    {
      "_key": "lang-1",
      "_type": "language",
      "name": "Russian",
      "level": "Fluent (C1)",
      "value": 90
    },
    {
      "_key": "lang-2",
      "_type": "language",
      "name": "English",
      "level": "Professional (B2)",
      "value": 75
    }
  ]
}

writeFileSync(new URL('./seed-about.ndjson', import.meta.url), JSON.stringify(doc) + '\n')
console.log('wrote seed-about.ndjson')
