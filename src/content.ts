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
  "I started out turning Figma files into web pages. Now I work across the whole stack at SOFTEKO: the database, the API, the screens and the tests. I write the spec before the code, I lead large refactors, and I use AI coding agents inside strict rules, so moving faster never means lowering the bar.";

export const figures = [
  { value: "3+", label: "years building production TypeScript systems" },
  { value: "40+", label: "API features moved onto one shared set of types" },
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
    title: "Agree on one contract",
    body: "A shared Zod schema describes the endpoint once. The API and both frontends import the same types.",
    file: "packages/shared/saved-search.ts",
    code: `export const saveSearchBody = z.object({
  query: z.string().trim().min(1).max(200),
});

export type SaveSearchBody =
  z.infer<typeof saveSearchBody>;`,
  },
  {
    title: "Build it, with checkers watching",
    body: "Repository, service, docs, screen. CI checkers I wrote hold people and AI agents to the same standards.",
    file: "apps/api/saved-search.service.ts",
    code: `const [saved] = await db
  .insert(savedSearches)
  .values({ userId, query })
  .onConflictDoNothing()
  .returning();

// AC-2
if (!saved) {
  throw new ConflictError("SEARCH_ALREADY_SAVED");
}`,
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

export const algonyx = [
  {
    title: "Type centralization",
    body: "Led the refactor that moved 40+ API features onto one shared Zod package, giving the backend and both frontends a single contract per endpoint.",
  },
  {
    title: "AI harness engineering",
    body: "I work through a Claude Code setup of 7 specialist sub-agents, 35+ commands and skills, hooks and a code knowledge graph, and keep its rules in step with the code.",
  },
  {
    title: "CI code checkers",
    body: "Wrote checks for controller input, service shape, error messages and duplicate functions. People and agents pass the same ones.",
  },
  {
    title: "Features, end to end",
    body: "Drizzle and PostgreSQL repositories, services, Swagger docs, integration and Playwright tests, and Next.js screens that meet WCAG 2.2 AA.",
  },
  {
    title: "Platform work",
    body: "Cron schedules, rate limits, retry policies, Redis and BullMQ queues, Resend email webhooks and Cloudflare R2 storage.",
  },
  {
    title: "Documents",
    body: "A Google Drive connector, and Q&A over the documents people bring in.",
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
    images: [{ src: "/work/aiaxio.webp", alt: "Aiaxio home page with search and a grid of AI tools" }],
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
  { name: "Languages", items: "TypeScript, JavaScript, SQL, Dart, Python" },
  { name: "Backend", items: "Node.js, Express, REST API design, Zod, Swagger/OpenAPI, Redis, BullMQ, JWT" },
  { name: "Frontend", items: "React, Next.js App Router, TanStack Query, React Hook Form, Tailwind CSS, shadcn/ui, Flutter" },
  { name: "Data", items: "PostgreSQL, Drizzle ORM, MongoDB" },
  { name: "Quality", items: "Playwright for API and UI, integration testing, CI code checkers, WCAG 2.2" },
  { name: "AI workflow", items: "Spec-driven development, Claude Code, harness engineering, prompt and context design" },
  { name: "Tools", items: "Git, pnpm monorepos, Jira, Vercel, Cloudflare R2, Resend, Figma" },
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
