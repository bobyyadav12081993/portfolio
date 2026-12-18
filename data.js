/**
 * Central portfolio configuration & content store for Boby Yadav.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Boby Yadav",
    initials: "BY",
    handle: "@bobyyadav12081993",
    role: "Lead Front-End & Full Stack Developer",
    tagline:
      "Lead Front-End Developer with 11+ years of experience architecting high-performance React, Angular, and Web Component platforms — backed by Java, Spring Boot, MySQL, Redis, Kafka, and Consul microservices.",
    location: "Pune, India • Open to Remote / Hybrid",
    availability: "Lead Front-End / Full-Stack Roles",
    // Auto-computes total experience from Sept 2015 through the current month/year (Dec 2026 = 11 yrs 4 mos).
    careerStart: "2015-09",
    avatarUrl: "./assets/profile.jpg",
    resumeUrl: "",
  },

  // Anti-spam contact configuration (phone & DOB intentionally omitted from public site):
  contact: {
    emailUser: "byadav.sati",
    emailDomain: "gmail.com",
    // Optional free Web3Forms key (https://web3forms.com - 250 free submissions/mo):
    web3formsKey: "af89f4f2-15d8-4c6a-b540-842d49840c4f",
    preferredNote:
      "Phone number is kept private to prevent spam calls. Use the protected email copy button, the contact form, or LinkedIn DM to connect directly.",
  },

  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "github.com/bobyyadav12081993",
      url: "https://github.com/bobyyadav12081993",
      priority: "primary",
      hint: "Repositories, architecture & personal builds",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "linkedin.com/in/boby-yadav-185b65109",
      url: "https://www.linkedin.com/in/boby-yadav-185b65109/",
      priority: "primary",
      hint: "Career history & direct recruiter messages",
    },
    {
      id: "leetcode",
      label: "LeetCode",
      handle: "200+ Solved",
      url: "https://leetcode.com/u/byadav93/",
      priority: "secondary",
      hint: "Data Structures & Algorithms practice",
    },
  ],

  metrics: [
    { label: "Experience", value: "AUTO_EXPERIENCE", xray: "Sept 2015 → Present (Auto-updated)" },
    { label: "Current Role", value: "UI Lead @ Qualys", xray: "Aug 2020 → Present" },
    { label: "Frontend", value: "React & TypeScript", xray: "Redux Toolkit, Angular, Lit-Element" },
    { label: "Backend", value: "Java & Spring Boot", xray: "MySQL, Redis, Kafka, Consul" },
  ],

  stack: [
    {
      layer: "01 / Frontend Architecture",
      emphasis: "Lead Craft",
      summary: "Scalable SPAs, reusable component libraries, micro-frontend Web Components, and state architecture.",
      items: ["React.js", "Angular (1.x–9+)", "TypeScript", "Redux Toolkit", "Lit-Element", "RxJS", "SCSS / SASS", "Figma"],
      xrayNote: "Modular class & functional hooks architecture, Shadow DOM, and change-detection tuning.",
    },
    {
      layer: "02 / Backend, Messaging & Security",
      emphasis: "Full-Stack",
      summary: "REST microservices, relational & in-memory data stores, event streaming, service discovery, and front-end security.",
      items: ["Java", "Spring Boot", "MySQL", "Redis", "Kafka", "Consul", "RESTful APIs", "CSP & XSS Defense", "WCAG (a11y)"],
      xrayNote: "Spring Boot microservices with Consul discovery, Kafka events, Redis caching & MySQL persistence.",
    },
    {
      layer: "03 / Tooling, Testing & Scale",
      emphasis: "Delivery",
      summary: "Bundle optimization, automated testing, system design, and engineering mentorship.",
      items: ["Webpack & Babel", "Jest", "Testing Library", "System Design", "Data Structures", "Git", "JIRA"],
      xrayNote: "Code splitting, lazy loading, unit/integration test suites, and code review leadership.",
    },
  ],

  experience: [
    {
      role: "Lead Front-End / React Developer",
      company: "Qualys",
      location: "Pune, India",
      start: "2020-08",
      end: "present",
      highlights: [
        "Leading UI migration and ground-up React rebuild of core security product, improving performance by 40% and reducing load times by 25% for 500+ users.",
        "Optimized web assets and lazy loading strategies, cutting front-end load times by 50%.",
        "Hardened application security by adopting Content Security Policy (CSP), Security Headers, and XSS prevention.",
        "Implemented accessibility (a11y) and internationalization (i18n) standards — boosting global engagement by 25% and cutting accessibility complaints by 40%.",
        "Architected modular components with Redux Toolkit and custom hooks while mentoring junior developers via code reviews.",
      ],
      stack: ["React", "Redux Toolkit", "TypeScript", "CSP / Security", "a11y & i18n"],
      xray: {
        layer: "React UI ↔ Redux State ↔ Security Gateway",
        impact: "6+ yrs at Qualys (auto-calculated through current month)",
      },
    },
    {
      role: "Angular & Web Component Developer",
      company: "Cybage Software",
      location: "Pune, India",
      start: "2019-02",
      end: "2020-07",
      highlights: [
        "Directed a team crafting modular TypeScript designs with Lit-Element; evaluated 5+ libraries and built 10+ cross-platform booking Web Components.",
        "Worked on Angular 8/9 and backend REST integrations, leveraging Shadow DOM, ES modules, and class/prototypal inheritance.",
        "Optimized build pipelines with Webpack, Babel, and lazy loading while applying DSA to improve time and space complexity.",
      ],
      stack: ["Angular 8/9", "TypeScript", "Lit-Element", "REST APIs", "Webpack"],
      xray: {
        layer: "Shadow DOM Web Components ↔ REST APIs",
        impact: "Cross-platform hospitality booking engine & R&D POCs",
      },
    },
    {
      role: "Full-Stack Developer",
      company: "DXC Technology",
      location: "India",
      start: "2018-11",
      end: "2019-02",
      highlights: [
        "Engineered full-stack features end-to-end using React.js and Java / Spring Boot services.",
      ],
      stack: ["React.js", "Java", "Spring Boot", "MySQL"],
      xray: {
        layer: "React Client ↔ Spring Boot API ↔ MySQL",
        impact: "Full-stack product delivery",
      },
    },
    {
      role: "UI Developer",
      company: "Tata Consultancy Services (TCS)",
      location: "India",
      start: "2015-09",
      end: "2018-10",
      highlights: [
        "Built enterprise single-page applications using Angular (1.x & 2+), OOJS, and JavaScript in Agile/Scrum delivery teams.",
        "Delivered responsive client portals for global enterprises including McGraw-Hill Education, JLR (UK), and Fast Retailing (Japan).",
      ],
      stack: ["Angular 1.x / 2+", "JavaScript (OOJS)", "HTML5", "CSS3", "Bootstrap"],
      xray: {
        layer: "Enterprise SPA ↔ RESTful Services",
        impact: "3+ yrs across EdTech, Automotive & Retail domains",
      },
    },
  ],

  education: {
    degree: "Bachelor of Engineering in Information Technology",
    institution: "Samrat Ashok Technological Institute, Vidisha (MP)",
    period: "March 2011 – June 2015",
    grade: "CGPA: 7.59",
  },

  projects: [
    {
      id: "shopnest-ecommerce",
      featured: true,
      title: "ShopNest — Microservices E-Commerce Platform",
      status: "In Progress • 4-Repo Microservices Suite",
      subtitle: "React 19 + TypeScript storefront backed by Spring Boot catalog, JWT auth, MySQL & MCP AI server",
      description:
        "A full-stack shopping & catalog platform architected across four independent repositories. Implemented: responsive React/Tailwind UI with Vitest coverage, Spring Boot product catalog with Flyway UUID v7 migrations & Resilience4j, JWT/RBAC authentication service, and a Java MCP server for AI agents. In Progress: Redis caching, Kafka event streaming, Consul service discovery, and cloud hosting.",
      githubUrl: "https://github.com/bobyyadav12081993/product-catalog-ui",
      githubLabel: "UI Repo",
      extraLinks: [
        { label: "Catalog API", url: "https://github.com/bobyyadav12081993/product-catalog" },
        { label: "Auth Service", url: "https://github.com/bobyyadav12081993/user-auth-service" },
        { label: "MCP Server", url: "https://github.com/bobyyadav12081993/catalog-mcp" },
      ],
      liveUrl: "",
      cloneCmd: "git clone https://github.com/bobyyadav12081993/product-catalog-ui.git",
      stack: ["React 19", "TypeScript", "Tailwind CSS", "Vitest", "Java 17", "Spring Boot", "MySQL", "Flyway", "Resilience4j", "Redis (Roadmap)", "Kafka (Roadmap)", "Consul (Roadmap)"],
      architectureFlow: [
        { node: "React 19 + TS UI", detail: "Catalog browsing, price filters, JWT session & ADMIN RBAC (product-catalog-ui)" },
        { node: "UserAuthService", detail: "Spring Boot 4.2 + JJWT signup, login & token/role validation (:8081)" },
        { node: "Product Catalog API", detail: "Spring Boot 4.1 + MySQL + Flyway + Resilience4j + Groq AI pitch (:8080)" },
        { node: "Catalog MCP Server", detail: "Java 17 stdio MCP exposing list_categories, search_products & get_product" },
      ],
      highlights: [
        "Implemented: React 19 + Vite + Tailwind UI with Vitest & Testing Library test suite, proxying /api (:8080) and /auth (:8081).",
        "Implemented: Layered Spring Boot catalog with Flyway UUID v7 migrations, Resilience4j circuit breakers, Groq AI marketing pitch endpoint, and Testcontainers.",
        "Implemented: Dedicated UserAuthService (JJWT + Spring Security Crypto) and Java MCP server for AI-assisted catalog queries.",
        "In Progress (Roadmap): Redis read-through caching, Kafka async product/order events, and Consul service discovery.",
      ],
      codeSnippet: `// ShopNest Frontend -> Backend Service Contracts (product-catalog-ui)
// /api  -> product-catalog (Spring Boot :8080 | MySQL + Flyway + Resilience4j)
// /auth -> UserAuthService  (Spring Boot :8081 | JJWT + Role Validation)
// stdio -> catalog-mcp      (Java 17 MCP   | list_categories, search_products, get_product)`,
    },
    {
      id: "qualys-was",
      featured: true,
      title: "Web Application Scanning (WAS)",
      status: "Enterprise Production • Qualys",
      subtitle: "Ground-up React migration, dashboard analytics, and CSP/XSS security hardening",
      description:
        "Led the UI team at Qualys in migrating an enterprise scanning platform to React from scratch—introducing interactive dashboards, charts, lazy-loaded overlays, and strict front-end security.",
      githubUrl: "",
      liveUrl: "",
      cloneCmd: "",
      stack: ["React", "Redux Toolkit", "Lazy Loading", "CSP & XSS", "Charts & Widgets"],
      architectureFlow: [
        { node: "Dashboard UI", detail: "Interactive widgets, charts & lazy-loaded overlays" },
        { node: "State & Assets", detail: "Redux Toolkit + asset bundling (-50% load time)" },
        { node: "Security Layer", detail: "Content Security Policy, security headers & XSS defense" },
      ],
      highlights: [
        "Reduced front-end load time by 50% through asset optimization and route/component lazy loading.",
        "Built from-scratch React platform improving performance by 40% for 500+ enterprise users.",
        "Partnered daily with UX and backend security teams to ship accessible, hardened interfaces.",
      ],
      codeSnippet: "",
    },
    {
      id: "travelclick-booking",
      featured: false,
      title: "Booking Engine & R&D Platform",
      status: "Enterprise • Travelclick (US)",
      subtitle: "Cross-platform Lit-Element Web Components, Angular 8/9 & REST APIs",
      description:
        "Engineered reusable hotel room booking components in TypeScript & Lit-Element alongside Angular 8/9 screens, API integration, and R&D proof-of-concepts in React and Vue.js.",
      githubUrl: "",
      liveUrl: "",
      cloneCmd: "",
      stack: ["Angular 8/9", "Lit-Element", "TypeScript", "REST APIs", "Web Components"],
      architectureFlow: [
        { node: "Web Components", detail: "10+ cross-platform Shadow DOM booking widgets" },
        { node: "API Integration", detail: "End-to-end screen flows & backend API communication" },
      ],
      highlights: [
        "Evaluated 5+ Web Component libraries and delivered 10+ customizable booking modules.",
        "Explored next-gen R&D prototypes across React and Vue.js.",
      ],
      codeSnippet: "",
    },
    {
      id: "mcgraw-hill-gps",
      featured: false,
      title: "Global Permission System",
      status: "Enterprise • McGraw-Hill Education",
      subtitle: "20+ interactive Angular 4 screens with advanced category search & REST integration",
      description:
        "Delivered end-to-end asset permission management UI with multi-category publication search, boosting user engagement by 40% and cutting load time by 25%.",
      githubUrl: "",
      liveUrl: "",
      cloneCmd: "",
      stack: ["Angular 4", "RESTful APIs", "HTML5", "CSS3", "ngx-bootstrap"],
      architectureFlow: [
        { node: "Search & Filter UI", detail: "Advanced multi-category publication search" },
        { node: "RESTful Integration", detail: "20+ screens synced with backend permissions" },
      ],
      highlights: [
        "Improved user engagement by 40% and decreased screen load time by 25%.",
      ],
      codeSnippet: "",
    },
    {
      id: "fast-retailing-wms",
      featured: false,
      title: "Multiple Warehouse Management & JLR Portals",
      status: "Enterprise • Fast Retailing (Japan) & JLR (UK)",
      subtitle: "WCAG-accessible middleware grids, API integration & Angular change-detection tuning",
      description:
        "Built WCAG-compliant warehouse middleware UI with paginated/searchable grids for Fast Retailing, plus Planning & Portfolio Tracking systems for Jaguar Land Rover (UK).",
      githubUrl: "",
      liveUrl: "",
      cloneCmd: "",
      stack: ["AngularJS", "REST APIs", "WCAG (a11y)", "Bootstrap", "Performance"],
      architectureFlow: [
        { node: "Accessible Grids", detail: "WCAG a11y + pagination & search optimization" },
        { node: "Change Detection", detail: "Tuned Angular digest/detection performance" },
      ],
      highlights: [
        "Implemented full WCAG web accessibility standards for high-volume retail middleware.",
        "Served as UI Reviewer optimizing Angular component change-detection behavior for JLR (UK).",
      ],
      codeSnippet: "",
    },
  ],
};
