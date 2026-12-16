import ava from "@/assets/img/profile.jpg";
import {aboutSVGs} from "@/assets/svg";
import {socials} from "@/app/links.ts";

export type Language = {
    name: string
    level: string
    value: number
}
type AboutPage = {
    info: InfoPage
    stack: string[]
    languages: Language[]
}
export type Cards = {
    id: string
    title: string
    period: string
    body: string
}[]
export type InfoPage = {
    ava: string
    icons: {
            icon: string
            link: string
        }[]
    hero: string
    subtitles: string[]
    cards: {
        experience: Cards
        education: Cards
    }
}
const aboutPage: AboutPage = {
    info: {
        ava: ava,
        icons: socials,
        hero: "i'm Nursain Temirtas",
        subtitles: [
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
            "and I write skills for the team.",
        ],
        //todo: russian switch i18
    //     Я Front-end разработчик, который специализируется на создании чистых, производительных и масштабируемых интерфейсов. В моей работе я опираюсь на глубокое понимание экосистем React и Vue.js, что позволяет мне гибко подходить к архитектуре каждого проекта. Я имею опыт разработки бесшовных SPA на Next.js и интеграции фронтенда с Laravel через Inertia.js, создавая быстрые и надежные веб-приложения.
    //
    //         В моем арсенале — работа с широким спектром UI-решений: от гибкого Tailwind CSS и Shadcn UI до комплексных библиотек вроде Material UI, Element Plus, Chakra UI и Ant Design. Я уделяю большое внимание управлению состоянием данных, свободно используя Zustand, TanStack Query и Redux (включая Redux Toolkit), чтобы обеспечивать стабильную работу приложений со сложной бизнес-логикой.
    //
    // Для меня технологии — это прежде всего инструменты для решения задач, поэтому я не ограничиваю себя одним стеком. Я легко адаптируюсь к новым фреймворкам и готов оперативно включиться в работу над проектом с другими технологиями, если команде требуется усиление. Мой бэкграунд в электронике и инженерном проектировании приучил меня к структурному мышлению и умению быстро разбираться в самых запутанных системах.
        cards: {
            experience: [
                {
                    id: crypto.randomUUID(),
                    title: "SaaS Platform (NDA)",
                    period: "May 2025 - Present",
                    body: "Full-stack Developer\n" +
                        "• Microservice ecosystem for accountants (~5M users a year): Vue 3, Nuxt 4, TypeScript, Python/FastAPI, PostgreSQL, Redis, Celery, gRPC, Docker\n" +
                        "• Online academy frontend (Nuxt 4 SSR), from scratch as the sole developer: catalog, cart with promo codes, card and invoice payments, user account, ~420 Vitest tests\n" +
                        "• Online academy backend (FastAPI), solely maintaining: 171 endpoints, promotions, checkout, idempotent payments, 1C and LMS integrations, 649 pytest tests\n" +
                        "• Ecosystem admin panel (Vue 3 + TypeScript) from scratch: 86 pages, 7 feature modules, JWT auth, typed RBAC, ~3,900 tests\n" +
                        "• SSO frontend: OTP sign-in, registration, password recovery, CSRF and open-redirect protection"
                },
                {
                    id: crypto.randomUUID(),
                    title: "Freelance / Subcontract",
                    period: "Apr 2025 - Present",
                    body: "Full-stack Developer\n" +
                        "• B2B real estate platform (Laravel, React + Inertia SSR, PostgreSQL/PostGIS): entire frontend, faceted search with maps, Stripe plans, step-by-step object editor, LLM price-list import UI\n" +
                        "• Omvo, AI sales assistant SaaS for WhatsApp (NestJS, React, MobX): storefront, product admin, transactional email\n" +
                        "• Media website (Next.js, headless WordPress): email, Google and Facebook OAuth authentication, landing page\n" +
                        "• Kids products catalog (Vue 3 + Supabase): built solo from scratch, admin CRUD, Vercel deploy"
                },
                {
                    id: crypto.randomUUID(),
                    title: "Cargo 108 / OV Digital",
                    period: "Dec 2024 - Apr 2025",
                    body: "Frontend Developer\n" +
                        "• Cargo 108: migrated the logistics app from legacy code to a Vue 3 + TypeScript SPA\n" +
                        "• OV Digital: landing pages with React + GSAP, Core Web Vitals optimization (PageSpeed 90+)\n" +
                        "• Deployed an SMTP server with DKIM/SPF for email delivery"
                },
            ],
            education: [
                {
                    id: crypto.randomUUID(),
                    title: "NKZU",
                    period: "sep. 2022 - may. 2026",
                    body: "Bachelor’s degree in Information and Communication Technologies.\nGPA:3.2\n Gained expertise in engineering and computational mathematics with a specialization in computation, focusing on numerical methods, optimization algorithms, data analysis, and mathematical modeling, alongside a strong foundation in networking basics (OSI model, routing, switching), low-level programming fundamentals (C and Assembly basics), and higher mathematics including linear algebra, calculus, probability, and statistics.",
                },
                {
                    id: crypto.randomUUID(),
                    title: "javascript.ninja",
                    period: "2025",
                    body: "Effective TypeScript course (Fullstack track)."
                },
                {
                    id: crypto.randomUUID(),
                    title: "Ulbi TV",
                    period: "2023",
                    body: "Advanced Frontend course."
                },
                {
                    id: crypto.randomUUID(),
                    title: "IT-Incubator",
                    period: "2021 — 2022",
                    body: "Frontend Developer course. Built SPAs with React, TypeScript, and Redux Toolkit; REST API integration, unit testing, and Git-based team workflow.",
                }
            ],
        }
    },
    stack: aboutSVGs,
    languages: [
        {name: "Kazakh", level: "Native", value: 100},
        {name: "Russian", level: "Fluent (C1)", value: 90},
        {name: "English", level: "Professional (B2)", value: 75},
    ]
}
export default aboutPage;