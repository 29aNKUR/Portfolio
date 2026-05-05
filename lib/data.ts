export const data = {
  name: "Ankur Semle",
  title: "Senior Full Stack Engineer",
  tagline: "I ship products that make money.",
  sub: "React · Next.js · TypeScript · Node.js · AWS · AI/LLM",
  location: "Pune, India",
  email: "ankursemle10@gmail.com",
  linkedin: "https://linkedin.com/in/ankursemle",
  github: "https://github.com/29aNKUR",
  available: true,

  stats: [
    { value: "$1M+", label: "Revenue contributed", sub: "Online Ordering · 3 months" },
    { value: "600K+", label: "Daily active users", sub: "Across production systems" },
    { value: "5+", label: "Years experience", sub: "3 companies · AI-native" },
    { value: "~30%", label: "Velocity lift", sub: "AI-native workflow · proven" },
  ],

  about: `I ship products that make money. Not features — products.

At Particle41, I owned an Online Ordering platform from blank file to $1M+ revenue in 3 months. At Tech9, I'm the technical anchor of a cloud-native SaaS used by vehicle dealers across the US. At Infosys, I built government portals for 600K+ Canadians daily.

My stack — React 18, Next.js, TypeScript, Node.js, PostgreSQL, AWS Lambda — is deep, not checkbox-deep. I use Claude Code, Cursor, and Copilot as core development tools daily: a structured spec → generate → verify → review workflow that runs ~30% faster.

I raise the bar wherever I join. I've introduced CI/CD, TDD, PR standards, and sprint discipline at companies that had none — without slipping a single deadline.`,

  skills: [
    {
      category: "Frontend",
      color: "teal",
      items: ["React 18", "Next.js App Router", "TypeScript", "TailwindCSS", "MUI", "Redux Toolkit", "Zustand", "AG Grid Enterprise", "TanStack Router", "Storybook", "WCAG"]
    },
    {
      category: "Backend",
      color: "purple",
      items: ["Node.js", "Express.js", "Python", "FastAPI", "REST APIs", "WebSockets", "AWS Lambda", "Step Functions", "SNS/SES/S3", "Serverless", "Event-driven"]
    },
    {
      category: "Data",
      color: "pink",
      items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Prisma ORM", "pgvector", "Supabase", "Schema Design", "Query Optimisation", "Composite Indexing"]
    },
    {
      category: "AI / LLM",
      color: "teal",
      items: ["LangChain", "OpenAI API", "RAG Pipelines", "ChromaDB", "Groq (Llama 3)", "Prompt Engineering", "Vector Databases", "Sentence Transformers", "Agentic Workflows"]
    },
    {
      category: "Tooling",
      color: "purple",
      items: ["GitHub Actions", "Docker", "Turborepo", "Vercel", "Railway", "SonarCloud", "Jest", "Vitest", "Cypress", "TDD", "CI/CD"]
    },
    {
      category: "AI Dev Tools",
      color: "pink",
      items: ["Claude Code", "Cursor", "GitHub Copilot", "Spec → Generate → Verify → Review"]
    },
  ],

  experience: [
    {
      role: "Senior Full Stack Engineer",
      company: "Tech9",
      client: "Client: DGS SmartDealer",
      period: "Nov 2025 – Present",
      location: "Remote · India",
      stack: "React 18 · TypeScript · Node.js · AWS Lambda · PostgreSQL · Redis",
      current: true,
      highlights: [
        { metric: "~30% faster delivery", detail: " — pioneered AI-native dev at Tech9 using Claude Code + Cursor. Spec-generate-verify-review loops now standard across the team." },
        { metric: "Zero-downtime migrations", detail: " — PostgreSQL + Prisma ORM architecture with composite indexing under US-dealer production load." },
        { metric: "Technical anchor", detail: " — set component patterns, design system standards, PR review culture, and TDD practices for a distributed remote Agile team." },
      ],
      bullets: [
        "Engineered serverless REST APIs on AWS Lambda with API Gateway, S3, SES, SNS, and Step Functions for resilient event-driven workflows.",
        "Redis caching layer eliminating database bottlenecks on high-traffic endpoints.",
      ]
    },
    {
      role: "Senior Full Stack Engineer",
      company: "Particle41",
      client: "Client: Anderson Business Advisors",
      period: "Mar 2024 – Oct 2025",
      location: "Remote · India",
      stack: "Next.js 14 · TypeScript · Node.js · PostgreSQL · AWS · 100K+ users",
      current: false,
      highlights: [
        { metric: "$1M+ revenue in 3 months", detail: " — owned Online Ordering from blank file to production: spec, API design, PostgreSQL schema, Next.js UI, CI/CD. Launched Aug 2024." },
        { metric: "60% fewer support tickets", detail: " — Tax Organizer for 100K+ users: scalable PostgreSQL model, composite indexing, automated background jobs." },
        { metric: "100/100 Lighthouse scores", detail: " — Next.js SSR, code splitting, lazy loading. 45% faster load. 50% faster API via PostgreSQL query optimisation at peak traffic." },
      ],
      bullets: [
        "Walked into a team with zero engineering process. Left it with GitHub Actions CI/CD, SonarCloud, TDD, sprint ceremonies, and PR standards — without slipping a single deadline.",
      ]
    },
    {
      role: "Senior Software Engineer",
      company: "Infosys",
      client: "Client: Ministry of Transportation, Ontario",
      period: "Aug 2020 – Feb 2024",
      location: "Indore · India",
      stack: "React · TypeScript · Node.js · PostgreSQL · MySQL · REST APIs · WCAG 2.1",
      current: false,
      highlights: [
        { metric: "600K+ daily users", detail: " — built MTO Canada government portals: License Registration, Medical Review, License Renewal, Online Career Records." },
        { metric: "+25% revenue, +30% retention", detail: " — led perf initiative: cut page load 50% via systematic optimisation across all portals." },
      ],
      bullets: [
        "Built Health Monitoring Tool — real-time observability dashboard (Node.js + TypeScript) across MySQL/PostgreSQL backends.",
        "Implemented government-grade WCAG 2.1 AA. Managed 5 concurrent projects in Agile, mentored engineers team-wide.",
      ]
    }
  ],

  projects: [
    {
      name: "AI Doc Chat",
      tagline: "Full-Stack RAG Application in Production",
      description: "End-to-end RAG pipeline built from scratch: document ingestion → 512-token chunking → sentence-transformer embeddings → cosine similarity retrieval → context injection → streaming Llama 3 generation. Built with Claude Code and Cursor. All in production.",
      stack: ["Next.js", "TypeScript", "Python", "FastAPI", "LangChain", "ChromaDB", "Groq (Llama 3)", "Vercel", "Railway"],
      github: "https://github.com/29aNKUR/AI-DOC-CHAT",
      live: "https://ai-doc-chat-eta.vercel.app",
      color: "teal",
      year: "2026"
    },
    {
      name: "React Flow Pipeline Builder",
      tagline: "Visual Agentic Workflow Editor",
      description: "Node-based canvas editor: 9 custom node types (Input, Output, LLM, Prompt, API Call, Condition, Transform, Note), dynamic {{variable}} handles, JSON save/load, Python FastAPI DAG validation backend. Complex stateful UI and agentic architecture.",
      stack: ["React", "TypeScript", "React Flow", "TailwindCSS", "Python", "FastAPI", "Vercel", "Railway"],
      github: "https://github.com/29aNKUR/ai-pipeline-builder",
      live: "https://ai-pipeline-builder.vercel.app",
      color: "purple",
      year: "2026"
    }
  ]
};
