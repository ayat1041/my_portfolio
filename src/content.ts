/** All the words on the site live here. Edit this file to update the content. */

export const links = {
  email: "ayat.dihan6593@gmail.com",
  phone: "+8801784065359",
  linkedin: "https://www.linkedin.com/in/thisisayat/",
  github: "https://github.com/ayat1041",
  resume: "/Ayat-Rahman-Resume.pdf",
};

export const nav = [
  { label: "Process", href: "#process" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const about =
  "I started out building Excel web add-ins, moved into frontend engineering and complex interface design, then took on the backend. Today I work across the full stack at SOFTEKO, from system design to the last test. I write the spec before the code, and I engineer the harness my AI agents work in: the commands, skills, hooks and checks that let them move fast without lowering the bar.";

export const figures = [
  { value: "3+", label: "years building production TypeScript systems" },
  { value: "1,000+", label: "commits in Algonyx, the platform I help build as a core engineer" },
  { value: "18,000+", label: "AI tools you can browse on Aiaxio, whose frontend I led" },
];

export type Step = { title: string; body: string; file: string; code: string };

/** The feature is invented for the demo; the steps are how Ayat works. */
export const steps: Step[] = [
  {
    title: "Write down what must be true",
    body: "Every feature starts as a requirements doc with numbered acceptance criteria. Follow number two.",
    file: "Requirements",
    code: `Feature: saved searches

AC-1  A signed-in user can save a search.
AC-2  The same search can't be saved twice.
AC-3  A user can delete a saved search.`,
  },
  {
    title: "Decide how before touching code",
    body: "The technical design settles the hard parts early. Then it becomes Jira issues and an implementation guide.",
    file: "Technical design",
    code: `Covers AC-2

Table     saved_searches
Rule      unique (user_id, query)
On clash  409 SEARCH_ALREADY_SAVED

The database enforces it, so two
fast clicks can't slip through.`,
  },
  {
    title: "Hand it to the harness",
    body: "A command gives Claude Code the approved design. Sub-agents each take the part they specialise in, working from the spec, not from guesses.",
    file: ".claude/commands/implement.md",
    code: `Implement the approved design for AC-2.

1. Read the requirement and the design.
2. Find related code in the knowledge graph.
3. Give each part to the right sub-agent.
4. Run the checkers and fix what they flag.
5. If the design and the code disagree,
   stop and ask.`,
  },
  {
    title: "Let the checkers say no",
    body: "I wrote CI scripts that check structure, not just syntax. People and AI agents are held to the same standards.",
    file: "CI code checkers",
    code: `controller input      ok
service shape         ok
duplicate functions   ok
error messages        1 problem

saved-search.service.ts
  AC-2 must return SEARCH_ALREADY_SAVED,
  found a hand-written message`,
  },
  {
    title: "Prove it",
    body: "Each test carries the number of the criterion it proves, so you can trace any line back to the reason it exists.",
    file: "e2e/saved-search.spec.ts",
    code: `test("AC-2: no duplicate searches", async ({ request }) => {
  const save = () =>
    request.post("/saved-searches", {
      data: { query: "react" },
    });

  expect((await save()).status()).toBe(201);
  expect((await save()).status()).toBe(409);
});`,
  },
];

export const harness = {
  title: "The harness",
  body: "An agent forgets a rule buried in a prompt. So I put each rule in the layer that suits it, and let the layers check each other.",
  layers: [
    {
      kind: "instructions",
      title: "Instructions",
      purpose: "What is always true.",
      use: "One file covers the monorepo and each app has its own, so an agent only carries the rules for the code it's touching.",
    },
    {
      kind: "skills",
      title: "Skills",
      purpose: "Knowledge that's only needed sometimes.",
      use: "Stack facts and known hazards, like keeping a cache in step with the database, load when a task calls for them.",
    },
    {
      kind: "commands",
      title: "Commands",
      purpose: "Work I repeat, in a fixed order.",
      use: "They take a feature from requirements to technical design to issues. If the step before is missing, the command stops and asks.",
    },
    {
      kind: "agents",
      title: "Sub-agents",
      purpose: "Narrow jobs with narrow permissions.",
      use: "One builds features, one writes migrations, one writes tests. Reviewers can read the code but not edit it, so no agent signs off its own work.",
    },
    {
      kind: "hooks",
      title: "Hooks",
      purpose: "Rules that can't rely on memory.",
      use: "Before an agent searches the code, a hook points it to a knowledge graph of the codebase. Another warns when that graph is out of date.",
    },
    {
      kind: "checks",
      title: "CI checks",
      purpose: "The final say.",
      use: "Scripts check code structure, package boundaries, and that acceptance criteria have tests. People and agents face the same ones.",
    },
  ],
} as const;

export const algonyx = [
  {
    title: "Spec-driven development",
    body: "Features move from numbered acceptance criteria to technical design, Jira issues and implementation guides. Every test names the criterion it proves.",
  },
  {
    title: "Monorepo architecture",
    body: "An Express 5 API, two Next.js 15 apps and shared packages in one pnpm monorepo. I led a refactor across 40+ of its API features.",
  },
  {
    title: "Project structure",
    body: "Clear layers for controllers, services and repositories, enforced by CI scripts I wrote, so the codebase stays predictable for people and agents.",
  },
  {
    title: "Queues and scheduling",
    body: "Redis and BullMQ queues for background jobs, cron schedules, and retry policies for when things fail.",
  },
  {
    title: "Integrations",
    body: "Resend email webhooks, Cloudflare R2 storage, a Google Drive connector, and Q&A over documents. Rate limits where they're needed.",
  },
  {
    title: "Shipping it properly",
    body: "PostgreSQL with Drizzle, Swagger docs, integration and Playwright tests, and Next.js screens that meet WCAG 2.2 AA.",
  },
];

export const roles = [
  {
    title: "Junior Software Developer",
    place: "SOFTEKO, internship",
    dates: "Sep 2023 – Nov 2023",
    body: "Built Microsoft Office add-ins with Office JS, TypeScript and React on a MERN backend.",
  },
  {
    title: "Frontend Web Developer",
    place: "PurpleLeaf Ltd., part-time, remote",
    dates: "Apr 2023 – Sep 2023",
    body: "Built web pages from Figma and Zeplin designs, looked after new and existing projects, and handled part of the deployment.",
  },
];

export type Project = {
  id: string;
  name: string;
  body: string;
  role: string;
  tech: string;
  images: { src: string; alt: string }[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "aiaxio",
    name: "Aiaxio",
    body: "A curated directory of 18,000+ AI tools for 3,600+ tasks. Browse by category, task or tool type, then narrow by what's trending and what it costs.",
    role: "Led the whole frontend architecture, integrated the APIs and contributed to the backend.",
    tech: "Next.js, REST APIs",
    images: [{ src: "/work/aiaxio.webp", alt: "Aiaxio tools page with search, filters and a grid of free AI tools" }],
    links: [
      { label: "Visit aiaxio.com", href: "https://aiaxio.com/" },
      { label: "GitHub", href: "https://github.com/aiaxio-com" },
    ],
  },
  {
    id: "compresspdf",
    name: "CompressPDF.to",
    body: "Makes PDFs smaller in the browser. Drop in a file, or pull one from Google Drive, Dropbox or a link.",
    role: "Led the whole frontend architecture and integrated the compression APIs.",
    tech: "Next.js, REST APIs",
    images: [{ src: "/work/compresspdf.webp", alt: "CompressPDF home page with a file upload panel" }],
    links: [{ label: "Visit compresspdf.to", href: "https://compresspdf.to/" }],
  },
  {
    id: "mobile",
    name: "CompressPDF mobile",
    body: "The same tool as a native app. I learned Flutter for this one, and two of us built and shipped the whole thing.",
    role: "Built the app in a team of two and released it on Google Play and the Apple App Store.",
    tech: "Flutter, Dart",
    images: [
      { src: "/work/app-1.webp", alt: "App screen for choosing a target file size" },
      { src: "/work/app-2.webp", alt: "App screen for uploading files" },
      { src: "/work/app-4.webp", alt: "App screen with compression options" },
    ],
    links: [
      { label: "Get it on Google Play", href: "https://play.google.com/store/apps/details?id=com.compresspdf.to" },
    ],
  },
];

const gh = "https://github.com/ayat1041/";
export const earlier = [
  {
    name: "Summer Sounds Academy",
    body: "A summer music school with student, instructor and admin roles, and Stripe payments.",
    image: "/work/summer-sounds-academy.webp",
    live: "https://summer-sounds-academy.web.app/",
    code: gh + "summer-sounds-academy-client-assignment-12",
  },
  {
    name: "Lego Mart",
    body: "A Lego shop with categorised collections.",
    image: "/work/lego-mart.webp",
    live: "https://lego-mart.web.app/",
    code: gh + "lego-mart-client-assignment-11",
  },
  {
    name: "Desi Eats",
    body: "Recipes from chefs of royal Indian cuisine.",
    image: "/work/desi-eats.webp",
    live: "https://desi-eats-d9f96.web.app/",
    code: gh + "desi-eats-client-assignment-10",
  },
];

export const skills = [
  { name: "AI engineering", items: "Claude Code, sub-agents, commands, skills, hooks, harness engineering, prompt and context design" },
  { name: "Architecture", items: "System design, spec-driven development, monorepo architecture, project structure, REST API design" },
  { name: "Backend", items: "Node.js, Express, Redis, BullMQ, cron jobs, rate limiting, webhooks, JWT, Zod, Swagger/OpenAPI" },
  { name: "Frontend", items: "React, Next.js App Router, TanStack Query, React Hook Form, Tailwind CSS, shadcn/ui, Flutter" },
  { name: "Data", items: "PostgreSQL, Drizzle ORM, MongoDB" },
  { name: "Quality", items: "Playwright for API and UI, integration testing, CI code checkers, WCAG 2.2" },
  { name: "Languages", items: "TypeScript, JavaScript, SQL, Dart, Python" },
  { name: "Tools", items: "Git, pnpm, Jira, Vercel, Cloudflare R2, Resend, Figma" },
];

export const background = [
  {
    title: "Education",
    lines: [
      "BSc, major in Computer Science, Daffodil International University, 2019–2023. CGPA 3.77.",
      "Complete Web Development Course, Programming Hero, 2023.",
    ],
  },
  {
    title: "Competitions",
    lines: [
      "9th in the DIU Math Olympiad, 2019.",
      "ICPC Asia Dhaka Regional preliminary, 2019.",
      "Problem solver at the DIU ACM Lab.",
    ],
  },
  {
    title: "Off the keyboard",
    lines: [
      "Music Team Lead, Daffodil Cultural Club, 2020–2021.",
      "Class representative for four years.",
      "Speaks Bengali, English and Hindi.",
    ],
  },
];
