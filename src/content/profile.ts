/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT: single source of truth
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every word on the site lives in this file. Edit here, never in components.
 *
 *  Sources: Haseeb_AI_Munich.pdf + Haseeb_Ramzan_FlowCV_Resume_2026-11-19.pdf.
 *  Anything NOT on either CV is marked `TODO:`. Search for "TODO" before
 *  publishing. Links left as `href: null` are hidden on the site.
 *
 *  Writing style: plain, first person, short sentences. No em dashes.
 *
 *  Structure rule: PROFESSIONAL EXPERIENCE (employers) and PROJECTS
 *  (independent, academic and open source work) are kept strictly separate.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/* ───────────────────────────── Types ───────────────────────────── */

export type WorkId = "detoxi" | "cytomate" | "alachisoft";
export type ProjectId = "lambda" | "harness" | "privategpt" | "vstorm" | "vriend" | "predictivedesk" | "integreat";
/** Where a skill was used. Powers the skills filter. */
export type EvidenceId = WorkId | ProjectId;

export type Link = { label: string; href: string | null };

export type Metric = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  /** Optional "before" value, rendered struck through before the result. */
  from?: number;
};

export type DiagramId = "agent" | "harness" | "storm" | "migrant";

export type CaseStudy = {
  id: string;
  title: string;
  kicker: string;
  period: string;
  context: string;
  summary: string;
  stack: string[];
  links: Link[];
  metrics: Metric[];
  /** Optional architecture diagram (see components/projects/diagrams/specs.ts). */
  diagram?: DiagramId;
  diagramCaption?: string;
  /** Optional screenshots (files in /public/projects/). The first one is shown large. */
  gallery?: { src: string; width: number; height: number; alt: string; caption?: string }[];
  problem: string;
  approach: string;
  decisions: { title: string; body: string }[];
};

export type Role = {
  id: WorkId;
  company: string;
  role: string;
  location: string;
  start: string; // YYYY-MM
  end: string | null; // null = present
  summary: string;
  stats?: { value: string; label: string }[];
  highlights: string[];
  stack: string[];
  badge?: string;
  /** Public links (e.g. app store pages). Entries with `href: null` are hidden. */
  links?: Link[];
};

export type Education = {
  school: string;
  degree: string;
  location: string;
  start: string;
  end: string | null;
  notes?: string[];
};

/* ───────────────────────────── Identity ───────────────────────────── */

export const profile = {
  name: "Haseeb Ramzan",
  shortName: "Haseeb",
  initials: "HR",
  title: "AI Engineer & Software Developer",
  location: "Passau, Germany",
  coordinates: "48.57°N 13.43°E",
  timeZone: "Europe/Berlin",

  /** The site's public address. Used for the sitemap, robots.txt and link previews.
   *  Change it here if you move to a custom domain (or set NEXT_PUBLIC_SITE_URL). */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://haseebramzan.vercel.app",

  email: "hramzan0475@gmail.com",
  links: {
    github: "https://github.com/haseeb475",
    linkedin: "https://www.linkedin.com/in/haseebramzan",
    /** Your CV at /public/resume.pdf. Use a version without your phone number, since it's public. */
    resume: "/resume.pdf",
  },

  seo: {
    description:
      "Haseeb Ramzan is a software engineer in Passau, Germany. He builds web platforms, mobile apps and AI systems, working mostly in Python, TypeScript and Kotlin.",
    keywords: ["Haseeb Ramzan", "AI Engineer", "Software Developer", "Agentic AI", "LLM", "RAG", "TypeScript", "Python", "Passau", "Germany"],
  },
} as const;

/* ───────────────────────────── Hero ───────────────────────────── */

export const hero = {
  /** Words wrapped in *asterisks* render in italic serif. */
  headline: "I build web and mobile apps, and *lately* a lot of AI agents.",
  intro:
    "I'm Haseeb, a software engineer in Passau, Germany. I've spent the last three years building web platforms for banks and government clients and working on a mobile app with over 20,000 downloads. Right now I'm most interested in AI agents that can find and fix bugs in a codebase by themselves.",
  availability: {
    open: true,
    label: "Available for work",
    detail: "Full-time roles and freelance projects",
  },
};

/* ───────────────────────────── About ───────────────────────────── */

export const about = {
  pullQuote:
    "My favourite part of the job comes after launch, when people start using what you built and you learn what you got wrong.",
  paragraphs: [
    "I studied Computer Science at FAST in Islamabad. My first job was at Alachisoft, writing C# for a distributed cache. Then I spent a year and a half working remotely for Cytomate in Doha, building web platforms for banks, healthcare companies and government teams. Clients like that run security audits, so testing, logging and access control were never optional.",
    "Now I'm in Germany, doing a master's in AI Engineering at the University of Passau. Next to my studies I work as a Werkstudent at detoxi Health, where we have two apps in the stores and a third in development. In my spare time I build AI agents. The one I'm proudest of fixes bugs in open source repos and scores 37% on SWE-bench Verified.",
  ],
  /** Short summary in German for recruiters in Germany. Shown under the English paragraphs. */
  german: {
    label: "Kurz auf Deutsch",
    text: "Ich bin Haseeb, Softwareentwickler in Passau. Ich studiere AI Engineering (M.Sc.) an der Universität Passau und arbeite nebenbei als Werkstudent bei der detoxi Health GmbH an mobilen Apps. Davor habe ich für Firmen in Pakistan und Katar Webplattformen entwickelt. Ich bin offen für eine Festanstellung oder freiberufliche Projekte. Mein Deutsch ist noch auf A2-Niveau, aber ich lerne jeden Tag dazu.",
  },
  /** Highlight strip under the About text. Keep these simple and broadly understandable. */
  notes: [
    { k: "Professional experience", v: "3+ years" },
    { k: "App downloads", v: "20K+" },
    { k: "Companies across", v: "3 countries" },
    { k: "Team award, 2024", v: "Best Cyber Security Solution" },
  ],
};

/* ───────────────────────────── Professional experience ───────────────────────────── */

export const experience: Role[] = [
  {
    id: "detoxi",
    company: "detoxi Health GmbH",
    role: "Werkstudent Software Developer",
    location: "Remote from Passau, team in Berlin",
    start: "2025-11",
    end: null,
    summary: "I work on detoxi's mobile apps, which help people cut down on screen time. Two are in the stores and a third is in development.",
    stats: [
      { value: "20K+", label: "downloads" },
      { value: "1,000+", label: "users in our usage study" },
      { value: "2", label: "apps in production" },
    ],
    highlights: [
      "Helped grow the main detoxi app (SolidJS and Capacitor) to over 20,000 downloads on Google Play and the App Store",
      "Added translations and payments so the app could launch in English and reach users outside Germany",
      "Wrote a Kotlin screen time plugin with a Focus Mode and rules for blocking apps",
      "Building a parental guidance app in React Native and Django, with a mood journal called “Logbuch”, in-app payments and AppsFlyer and Firebase tracking",
      "Launched a usage tracking app used by more than 1,000 people. We're now using that data to build a personal wellbeing score",
    ],
    stack: ["SolidJS", "Capacitor", "React Native", "Django", "Kotlin", "Firebase"],
    links: [
      { label: "Google Play", href: null }, // TODO: paste the detoxi Google Play URL
      { label: "App Store", href: null }, // TODO: paste the detoxi App Store URL
    ],
  },
  {
    id: "cytomate",
    company: "Cytomate",
    role: "Full Stack Developer",
    location: "Remote, team in Doha, Qatar",
    start: "2023-09",
    end: "2025-03",
    summary: "I built web platforms for banks, healthcare companies and government clients, working remotely with the team in Doha.",
    stats: [
      { value: "60%", label: "faster page loads" },
      { value: "3", label: "industries served" },
    ],
    highlights: [
      "Built web apps in TypeScript, React and Next.js, and designed REST APIs with role based access control",
      "Made pages load 60% faster with caching, lazy loading and code splitting",
      "Moved an old .NET desktop app to Electron so it runs on Windows, macOS and Linux",
      "Built PDF reports with Puppeteer and central logging with Elasticsearch, which helped the product earn Common Criteria certification",
      "Automated deployments, scheduled jobs and webhook integrations, which took a lot of manual work off the team",
    ],
    stack: ["TypeScript", "React", "Next.js", "Electron", "Elasticsearch", "Puppeteer"],
    badge: "Our team won Best Cyber Security Solution at the Qatar Digital Business Awards 2024",
  },
  {
    id: "alachisoft",
    company: "Alachisoft",
    role: "Software Engineer",
    location: "Islamabad, Pakistan",
    start: "2023-06",
    end: "2023-08",
    summary: "My first engineering job, working in C# on NCache, a distributed caching product.",
    stats: [{ value: "40%", label: "faster data exchange" }],
    highlights: [
      "Sped up data exchange between services by 40% with API automation and an event driven design",
      "Worked on serialization so cached data moved faster and more reliably between machines",
      "Built internal tools for caching and real time data sync",
    ],
    stack: ["C#", ".NET", "NCache"],
  },
];

export const education: Education[] = [
  {
    school: "University of Passau",
    degree: "M.Sc. Artificial Intelligence Engineering",
    location: "Passau, Germany",
    start: "2025-05",
    end: null,
    notes: ["Courses so far include Deep Learning and Introduction to AI Engineering"],
  },
  {
    school: "FAST National University of Computer and Emerging Sciences",
    degree: "B.S. Computer Science",
    location: "Islamabad, Pakistan",
    start: "2019-08",
    end: "2023-06",
    notes: [
      "Dean's List in Spring 2022, Fall 2022 and Spring 2023",
      "Teaching assistant for Calculus, Digital Logic Design, Probability and Statistics, and Differential Equations",
    ],
  },
];

/* ───────────────────────────── The journey (rally stage) ─────────────────────────────
 *  Work and study on one road. List stages oldest first; `journeyOrder` decides display order.
 *  `turn` picks the tulip arrow in the roadbook. `note` is a co-driver pace note.
 */

export type Turn = "start" | "right" | "left" | "hairpin" | "now";

export type JourneyStage =
  | { kind: "study"; school: string; city: string; country: string; turn: Turn; note: string }
  | { kind: "work"; id: WorkId; city: string; country: string; remote?: { city: string; country: string }; turn: Turn; note: string };

/** "newest-first" (like a CV) or "oldest-first" (like a story). The car drives whichever way you pick. */
export const journeyOrder: "newest-first" | "oldest-first" = "oldest-first";

export const journey: JourneyStage[] = [
  {
    kind: "study",
    school: "FAST National University of Computer and Emerging Sciences",
    city: "Islamabad",
    country: "Pakistan",
    turn: "start",
    note: "Start. Four years of straight road.",
  },
  { kind: "work", id: "alachisoft", city: "Islamabad", country: "Pakistan", turn: "right", note: "Short right, straight into C#." },
  {
    kind: "work",
    id: "cytomate",
    city: "Islamabad", // TODO: confirm where you worked from during Cytomate
    country: "Pakistan",
    remote: { city: "Doha", country: "Qatar" },
    turn: "left",
    note: "Keep left. A long stage, remote with a team in Doha.",
  },
  {
    kind: "study",
    school: "University of Passau",
    city: "Passau",
    country: "Germany",
    turn: "hairpin",
    note: "Hairpin. New country, new language.",
  },
  {
    kind: "work",
    id: "detoxi",
    city: "Passau",
    country: "Germany",
    remote: { city: "Berlin", country: "Germany" },
    turn: "now",
    note: "Flat out. Still on this stage.",
  },
];

/* ───────────────────────────── Projects (independent work) ───────────────────────────── */

export const projects: CaseStudy[] = [
  {
    id: "coding-lambda",
    title: "Coding Lambda",
    kicker: "An AI agent that fixes bugs",
    period: "2025", // TODO: confirm dates
    context: "Personal project", // TODO: academic, personal or open source?
    summary:
      "An agent that takes a bug report from an open source project and tries to fix it. It plans the change, looks up the relevant code, edits files in a sandbox and runs the tests. If they fail, it writes down what went wrong and tries again. Everything runs on open source models.",
    stack: ["Python", "vLLM", "FastAPI", "ChromaDB", "Git", "RAG"],
    links: [
      { label: "Source on GitHub", href: "https://github.com/haseeb475/coding-agent" },
    ],
    metrics: [
      { from: 32.2, value: 37.0, decimals: 1, suffix: "%", label: "SWE-bench Verified" },
      { value: 47.6, decimals: 1, prefix: "−", suffix: "%", label: "Fewer tokens used" },
      { value: 96.3, decimals: 1, suffix: "%", label: "HumanEval" },
      { value: 33, label: "Tools the agent can use" },
    ],
    diagram: "agent",
    diagramCaption: "The agent moves through fixed steps and calls tools through a guarded router.",
    problem: "A basic agent loop tends to get lost in a large repo. It calls the same tools over and over and burns through tokens without getting closer to a fix.",
    approach:
      "I split the work into fixed steps: plan, find code, edit, test and reflect. Each step only gets the tools it needs. For code search I combine the syntax tree with semantic search.",
    decisions: [
      { title: "Fixed steps", body: "You can see which step the agent is in, and stop it when it starts going in circles." },
      { title: "Better code search", body: "Looking up exact functions and classes, plus semantic search, gives the model less context but more of the right kind." },
      { title: "Learn from failures", body: "Edits and tests run in a sandbox. When a test fails, the agent writes a note for its next try." },
    ],
  },
  {
    id: "agent-harness",
    title: "Agent Harness",
    kicker: "A terminal-based agent system",
    period: "2026",
    context: "Open source",
    summary:
      "A command line harness for AI agents that I co-developed. Agents get an iteration cap, a token budget and sandboxed tools, and every run is traced so you can go back and see where it went wrong.",
    stack: ["Python 3.12", "MCP", "Qdrant", "OpenTelemetry", "Prometheus", "Grafana", "Jaeger", "Docker / Podman", "pytest"],
    links: [{ label: "Source", href: "https://github.com/haseeb475/agent-harness" }],
    metrics: [
      { value: 700, suffix: "+", label: "Tests running in CI" },
      { value: 100, suffix: "+", label: "Architecture decision records" },
      { value: 3, label: "MCP servers connected" },
      { value: 3, label: "Specialised sub-agents" },
    ],
    diagram: "harness",
    diagramCaption: "A ReAct loop with hard limits, tools discovered over MCP, scoped sub-agents and memory, and an evaluation layer that reads every run.",
    problem:
      "Left alone, agents can loop for ages, run through their token budget or edit files they shouldn't touch. And when a run fails, it's often hard to tell why.",
    approach:
      "We put a ReAct loop inside hard limits and clear permissions and connected tools through MCP. There are three sub-agents, a researcher, a writer and a critic, and each one only gets the tools it needs. Long-term memory is stored in Qdrant.",
    decisions: [
      {
        title: "Hard limits",
        body: "Iteration caps and a token budget ledger stop runaway loops. File tools only work inside isolated folders, and skills are loaded only when they're needed.",
      },
      {
        title: "Tools over MCP",
        body: "The agent picks up tools from MCP servers for scheduling, calendars and web search. We also wrote a few narrow tools of our own, like finding a free meeting slot or counting working days.",
      },
      {
        title: "Tracing every run",
        body: "We check each run's trace for retry storms, repeated calls and silent errors, and show the results in Prometheus, Grafana and Jaeger.",
      },
    ],
  },
  {
    id: "migrant-assistant",
    title: "Migrant Assistant",
    kicker: "A private guide through German bureaucracy",
    period: "2026",
    context: "Hackathon · 2nd place",
    summary:
      "Our team's entry for the AI4Good Hackathon in Munich. We built it for Tür an Tür Digitalfabrik's Integreat track and came second. It walks people who are new to Germany through tasks like registering their address, one step at a time, and their personal details stay on their own device.",
    stack: ["React", "Vite", "NestJS", "FastAPI", "RAG", "Ollama", "Gemini (optional)"],
    links: [{ label: "Source", href: null }], // TODO: repo or demo link
    metrics: [
      { value: 2, suffix: "nd", label: "Place in the Integreat track" },
      { value: 2, label: "Days to build it" },
      { value: 0, label: "Accounts needed to use it" },
    ],
    diagram: "migrant",
    diagramCaption: "A self-hostable stack. Personal details stay in the browser, and weak answers end in a refusal or a human counselor.",
    problem:
      "People who just arrived often don't know which step comes first, may not speak German yet, and have to hand very personal details to an AI. Tür an Tür wanted answers that are accurate and up to date, data that stays on the device, and an open stack they can host themselves.",
    approach:
      "We left out the chat window. People either answer a few guided questions or pick a goal, and get back cards with the documents, steps, appointments and sources they need. The answers are based on official pages and Integreat's regional content.",
    decisions: [
      {
        title: "Guided questions",
        body: "A Bubble Guide asks one question at a time, which helps when people don't yet know what to ask.",
      },
      {
        title: "Data stays in the browser",
        body: "Personal details are kept in a wallet in the browser. Questions are de-identified before retrieval, and users can see, export or delete everything.",
      },
      {
        title: "Every answer has a source",
        body: "Answers come from official and regional sources. If the sources are thin, it asks a follow-up question, says it can't help, or points to a human counselor.",
      },
    ],
  },
  {
    id: "vstorm",
    title: "VStorm",
    kicker: "A better scheduler for Apache Storm",
    period: "2023",
    context: "Bachelor thesis",
    summary:
      "A scheduler for Apache Storm that predicts whether each task needs mostly CPU, GPU or disk, and sends it to the machine that suits it best.",
    stack: ["Apache Storm", "Python", "Machine Learning", "Linux", "Bash"],
    links: [{ label: "Source", href: null }], // TODO: link (or remove)
    metrics: [
      { value: 30, prefix: "+", suffix: "%", label: "Better cluster usage" },
      { value: 70, prefix: "−", suffix: "%", label: "Setup time" },
    ],
    diagram: "storm",
    diagramCaption: "Live metrics go into a classifier, and the scheduler uses its predictions to place tasks.",
    problem: "Storm's default scheduler treats every task the same, so some machines get overloaded while others sit idle.",
    approach: "A small ML model guesses what kind of work each task is, and the scheduler places it accordingly. Setting up the cluster is fully scripted.",
    decisions: [
      { title: "Place work by type", body: "CPU, GPU and disk heavy tasks each go to a machine that has room for that kind of work." },
      { title: "Script the setup", body: "Linux and Bash scripts cut the time to set up a cluster by 70%." },
      // TODO: the AI CV says Vue.js, the FlowCV says Next.js for the dashboard. Confirm.
      { title: "Live dashboard", body: "A dashboard shows how busy each machine is in real time." },
    ],
  },
];

/** More independent projects, shown as a compact list under the case studies. */
export const moreProjects: { id?: ProjectId; title: string; period: string; body: string; stack: string; href: string | null; badge?: string }[] = [
  {
    id: "privategpt",
    title: "PrivateGPT",
    period: "2025",
    body: "A self-hosted assistant that answers questions from over 1,000 internal documents synced from SharePoint. Admins and users get their own views, and the documents stay on the company's own server.",
    stack: "Next.js · FastAPI · LangChain · OpenAI",
    href: null, // TODO
  },
  {
    id: "vriend",
    title: "Vriend",
    period: "2025",
    body: "A chatbot you can give different personalities. A FastAPI persona engine runs the conversation, MongoDB keeps past chats and user profiles, and the chat itself is a Next.js front end. It all runs in Docker.",
    stack: "FastAPI · MongoDB · Next.js · Docker",
    href: null, // TODO
  },
  {
    id: "predictivedesk",
    title: "PredictiveDesk",
    period: "2024",
    body: "A ticketing platform with a scikit-learn model that estimates how long each ticket will take to resolve, so teams can plan their week and stay within their SLAs.",
    stack: "MERN · scikit-learn",
    href: null, // TODO
  },
];

/* ───────────────────────────── Evidence (filter columns) ───────────────────────────── */

export const evidence: Record<EvidenceId, { label: string; kind: "work" | "project" }> = {
  detoxi: { label: "detoxi Health", kind: "work" },
  cytomate: { label: "Cytomate", kind: "work" },
  alachisoft: { label: "Alachisoft", kind: "work" },
  lambda: { label: "Coding Lambda", kind: "project" },
  harness: { label: "Agent Harness", kind: "project" },
  privategpt: { label: "PrivateGPT", kind: "project" },
  vstorm: { label: "VStorm", kind: "project" },
  vriend: { label: "Vriend", kind: "project" },
  predictivedesk: { label: "PredictiveDesk", kind: "project" },
  integreat: { label: "Migrant Assistant", kind: "project" },
};

/* ───────────────────────────── Skills ─────────────────────────────
 *  `used` = where the CVs show the skill in action. Empty means "I know it"
 *  (listed on a CV, not tied to a role or project here) and renders dashed.
 */

export type Skill = { name: string; used: EvidenceId[] };
export type SkillGroup = { id: string; label: string; skills: Skill[] };

export const expertise: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    skills: [
      { name: "Python", used: ["lambda", "harness", "privategpt", "vriend", "predictivedesk", "vstorm"] },
      { name: "TypeScript", used: ["detoxi", "cytomate"] },
      { name: "JavaScript", used: ["cytomate", "predictivedesk"] },
      { name: "Kotlin", used: ["detoxi"] },
      { name: "C#", used: ["alachisoft"] },
      { name: "Shell", used: ["vstorm"] },
    ],
  },
  {
    id: "frontend",
    label: "Frontend and mobile",
    skills: [
      { name: "React", used: ["cytomate", "predictivedesk", "integreat"] },
      { name: "Next.js", used: ["cytomate", "privategpt", "vriend"] },
      { name: "React Native", used: ["detoxi"] },
      { name: "Solid.js", used: ["detoxi"] },
      { name: "Capacitor", used: ["detoxi"] },
      { name: "Electron", used: ["cytomate"] },
      { name: "Tailwind CSS", used: [] },
    ],
  },
  {
    id: "backend",
    label: "Backend and APIs",
    skills: [
      { name: "FastAPI", used: ["lambda", "privategpt", "vriend", "integreat"] },
      { name: "NestJS", used: ["integreat"] },
      { name: "Node.js and Express", used: ["privategpt", "predictivedesk"] },
      { name: "Django", used: ["detoxi"] },
      { name: ".NET", used: ["alachisoft", "cytomate"] },
      { name: "REST APIs", used: ["cytomate", "predictivedesk"] },
      { name: "Microservices", used: ["cytomate", "privategpt"] },
      { name: "Event driven systems", used: ["alachisoft"] },
    ],
  },
  {
    id: "data",
    label: "Data",
    skills: [
      { name: "MongoDB", used: ["vriend", "predictivedesk"] },
      { name: "Vector databases", used: ["lambda", "harness", "privategpt"] },
      { name: "Elasticsearch", used: ["cytomate"] },
      { name: "NCache", used: ["alachisoft"] },
      { name: "PostgreSQL", used: [] },
      { name: "Redis", used: [] },
    ],
  },
  {
    id: "ai",
    label: "AI and ML",
    skills: [
      { name: "AI agents", used: ["lambda", "harness"] },
      { name: "MCP", used: ["harness"] },
      { name: "RAG", used: ["lambda", "privategpt", "integreat"] },
      { name: "LLM apps", used: ["privategpt", "vriend"] },
      { name: "vLLM", used: ["lambda"] },
      { name: "LangChain", used: ["privategpt"] },
      { name: "OpenAI API", used: ["privategpt"] },
      { name: "scikit-learn", used: ["predictivedesk"] },
      { name: "Ollama", used: ["integreat"] },
      { name: "Model evaluation", used: ["lambda", "harness"] },
    ],
  },
  {
    id: "infra",
    label: "Cloud and DevOps",
    skills: [
      { name: "Git and CI/CD", used: ["detoxi", "cytomate", "lambda", "harness"] },
      { name: "Docker", used: ["vriend", "harness"] },
      { name: "Observability", used: ["harness", "cytomate"] },
      { name: "pytest", used: ["harness"] },
      { name: "Linux", used: ["vstorm"] },
      { name: "Apache Storm", used: ["vstorm"] },
      { name: "AWS", used: [] },
    ],
  },
];

export const certifications = ["AWS Cloud Technical Essentials"];

/* ───────────────────────────── Outside of work ───────────────────────────── */

// verify: written in your voice. Change anything that doesn't sound like you.
export type Pastime = "football" | "volleyball" | "hiking" | "cars" | "tech" | "german";

export const beyond = {
  title: "Outside of *work.*",
  intro: "What I get up to when I'm not coding.",
  /** Volunteering / leadership, shown separately from the fun stuff. */
  volunteering: {
    org: "AIESEC in Germany",
    role: "Team Leader, Outgoing Global Volunteer",
    location: "Passau",
    start: "2025-11",
    body: "I lead a team that helps students find volunteering placements abroad. We work with AIESEC teams in other countries to match each student with a placement that fits them.",
    why: "I moved countries myself not long ago, so I know how big a step it is.",
    /** The illustration next to it: "pass" (boarding pass) or "globe". */
    visual: "pass" as "pass" | "globe",
  },
  items: [
    {
      id: "football" as Pastime,
      title: "Football",
      tag: "On the pitch",
      body: "Football is how I switch off. A game with friends at the end of the week fixes most things.",
      note: "best reset button there is",
      secret: [
        "Used to cheer for Barça. These days I'm all in on FC Bayern.",
        "Currently grinding my FIFA skills. The online lobbies are humbling.",
      ],
    },
    {
      id: "volleyball" as Pastime,
      title: "Volleyball",
      tag: "Learning",
      body: "I only started playing volleyball recently. My serve still goes wherever it wants, but I'm having a lot of fun.",
      note: "serve: loading…",
      // verify: playful notes I wrote. Replace with your own.
      secret: [
        "Skill check: bump ✓, set getting there, serve still loading.",
        "Goal for now: one serve that clears the net every time.",
      ],
    },
    {
      id: "hiking" as Pastime,
      title: "Hiking",
      tag: "Exploring",
      body: "I like finding trails I haven't walked yet. Passau is where three rivers meet, so there's a lot to explore without going far.",
      note: "next trail: who knows",
      secret: [
        "Made it to base camp of Nanga Parbat in Pakistan, one of the 8,000 m giants.",
        "In Bavaria I've walked plenty of trails, Eibsee and Tegernsee among them.",
        "Always looking for the next one, so send tips.",
      ],
    },
    {
      id: "cars" as Pastime,
      title: "Cars and rally",
      tag: "Petrolhead",
      body: "I love off-road rally and adventure driving. That's why a rally car drove you through my journey further up.",
      note: "yes, that's why",
      // verify: playful notes I wrote. Replace with your own.
      secret: [
        "Off-road over motorway, every single time.",
        "You've already met my favourite car. It drove you through my journey up there.",
      ],
    },
    {
      id: "tech" as Pastime,
      title: "Tech deep dives",
      tag: "Always watching",
      body: "I watch a lot of tech reviews and long deep dive videos, mostly about new gadgets and developer tools.",
      note: "just one more video",
      // verify: playful notes I wrote. Replace with your own.
      secret: [
        "Open browser tabs right now: too many to admit.",
        "The rule I break every week: just one more review.",
      ],
    },
    {
      id: "german" as Pastime,
      title: "Learning German",
      tag: "Daily practice",
      body: "English is easy for me. German takes daily effort, but it's slowly getting better.",
      note: "jeden Tag ein bisschen",
      // verify: playful notes I wrote. Replace with your own.
      secret: [
        "A2 right now. B1 is the next stop.",
        "Still losing every fight with the word Eichhörnchen.",
      ],
    },
  ],
  languages: [
    { name: "English", level: "C1" },
    { name: "German", level: "A2" },
  ],
};

/* ───────────────────────────── Contact ───────────────────────────── */

export const contact = {
  closing: "Have something in mind? *Let's talk.*",
  body: "I'm open to full-time roles and freelance projects. Send me a message and I'll get back to you.",
};

/* ───────────────────────────── Navigation ───────────────────────────── */

export const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Journey" },
  { id: "projects", label: "Projects" },
  { id: "expertise", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
