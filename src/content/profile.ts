export const profile = {
  name: "Omar Reda",
  initials: "OR",
  role: "Senior Full Stack Developer",
  stack: "React · Node.js · TypeScript",
  location: "Cairo, Egypt",
  email: "omarmreda95@gmail.com",
  timezone: "Africa/Cairo",
  site: "https://www.omarreda.dev",
  siteLabel: "omarreda.dev",
  relocation: "Open to relocating to Germany, the Netherlands or Portugal",
  linkedin: "https://www.linkedin.com/in/omarmreda",
  linkedinLabel: "linkedin.com/in/omarmreda",
  github: "https://github.com/omarmreda",
  githubLabel: "github.com/omarmreda",
  summary:
    "Senior Full Stack Developer who owns features, UI/UX and customer-reported fixes for a live, Cloud Fortified Atlassian Marketplace app, building across React and Node.js. Has also shipped React and Next.js products for SaaS and client websites across the US and Middle East. Known for thoroughly tested, maintainable code and clean architecture.",
} as const;

export type Job = {
  role: string;
  dates: string;
  company: string;
  place: string;
  accent: string;
  points: string[];
  tech: string[];
};

export const jobs: Job[] = [
  {
    role: "Senior Full Stack Developer",
    dates: "Apr 2024 – Present",
    company: "AppsDelivered",
    place: "Remote, United States",
    accent: "#1D7AFC",
    points: [
      "Own features end to end, frontend and backend, on Epic & Issue Templates, Recurring Tasks for Jira, a Forge-based Atlassian Marketplace app with Cloud Fortified status, rated 4.9/5 by 56 reviewers.",
      "Delivered 20+ full stack features with React and Node.js, each with 100% unit test coverage, and redesigned key screens to make the app easier to use.",
      "Refactored the legacy codebase, improving SonarQube maintainability by 40%.",
      "Diagnosed and fixed customer-reported bugs directly with support, keeping the app stable for paying customers.",
    ],
    tech: [
      "React",
      "Node.js",
      "TypeScript",
      "Atlassian Forge",
      "Atlaskit",
      "Zustand",
      "Jest",
      "SonarQube",
      "Jira Cloud",
    ],
  },
  {
    role: "Frontend Developer",
    dates: "Dec 2023 – Apr 2024",
    company: "Fifth Dimensions",
    place: "Cairo, Egypt",
    accent: "#8270DB",
    points: [
      "Built the company website for 5D Agency, 5d-agency.com, in Angular.",
      "Translated Figma designs into a responsive site and prototyped new web projects.",
    ],
    tech: ["Angular", "Tailwind CSS", "Bootstrap", "Umbraco", "Figma"],
  },
  {
    role: "Frontend Developer",
    dates: "Apr 2023 – Dec 2023",
    company: "IVAS",
    place: "Cairo, Egypt",
    accent: "#22A06B",
    points: [
      "Designed and built the company website ivas.com.eg, for a digital and value-added-services company operating in Egypt, Kuwait and the UAE.",
      "Built the frontend of a skydiving agency platform and prototyped additional web projects.",
    ],
    tech: ["React", "Next.js", "Angular", "Tailwind CSS", "Bootstrap", "Material UI"],
  },
  {
    role: "Architectural Site Engineer",
    dates: "Apr 2020 – Feb 2023",
    company: "Orbita for Contracting",
    place: "Cairo, Egypt",
    accent: "#E56910",
    points: [
      "Delivered large-scale construction projects on site before moving into software.",
    ],
    tech: [],
  },
];

export const skillGroups = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    label: "Frameworks and UI",
    items: [
      "React",
      "Node.js",
      "Next.js",
      "Angular",
      "Zustand",
      "Tailwind CSS",
      "Bootstrap",
      "Material UI",
      "Atlaskit",
    ],
  },
  {
    label: "Testing and quality",
    items: ["Jest", "Unit testing", "SonarQube"],
  },
  {
    label: "Tools and platforms",
    items: ["Git", "Figma", "Atlassian Forge", "Jira Cloud"],
  },
] as const;

export const education = [
  {
    title: "B.Eng., Architectural Engineering",
    dates: "2013 – 2018",
    detail: "The British University in Egypt (validated by Loughborough University)",
  },
  {
    title: "Professional Frontend Development Nanodegree",
    dates: "Udacity",
    detail: "React.js Cross-Skilling Track",
  },
] as const;

export const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
  "Hello from omarreda.dev",
)}`;

export const nav = [
  { href: "/#work", label: "Work" },
  { href: "/work/jira-templates", label: "Case study" },
  { href: "/#about", label: "About" },
  { href: "/cv", label: "CV" },
] as const;

export const proofs = [
  {
    value: "3+",
    label: "Years in software",
    note: "React, Node.js, TypeScript since 2023",
  },
  {
    value: "2",
    label: "Markets",
    note: "United States and the Middle East",
  },
  {
    value: "3",
    label: "Product teams",
    note: "Marketplace, agency, and client sites",
  },
] as const;

export const work = [
  {
    index: "A-101",
    title: "Epic & Issue Templates, Recurring Tasks for Jira",
    meta: "AppsDelivered · Remote, United States · Apr 2024 — Present",
    role: "Senior Full Stack Developer",
    summary:
      "A Cloud Fortified Atlassian Marketplace app for Jira. I own the feature from the React screen to the Node API, redesign the flows people use, and fix what paying customers report.",
    stack: ["React", "Node.js", "TypeScript", "Forge", "Atlaskit", "Zustand", "Jest"],
    href: "/work/jira-templates",
    hrefLabel: "Read the case study",
  },
  {
    index: "A-102",
    title: "5D Agency",
    meta: "Fifth Dimensions · Cairo · Dec 2023 — Apr 2024",
    role: "Frontend Developer",
    summary:
      "Company website for 5D Agency. Built in Angular from the Figma designs, as a responsive marketing site.",
    stack: ["Angular", "Tailwind", "Figma"],
    href: "https://5d-agency.com",
    hrefLabel: "5d-agency.com",
  },
  {
    index: "A-103",
    title: "IVAS",
    meta: "Cairo · Apr 2023 — Dec 2023",
    role: "Frontend Developer",
    summary:
      "Designed and built ivas.com.eg for a digital services company working across Egypt, Kuwait, and the UAE, and the frontend of a skydiving agency platform.",
    stack: ["React", "Next.js", "Angular", "Tailwind"],
    href: "https://ivas.com.eg",
    hrefLabel: "ivas.com.eg",
  },
] as const;

export const practice = [
  {
    index: "01",
    title: "The screen and the server",
    body: "A feature leaves as one piece. React and Atlaskit on the interface, Node on Forge behind it, Zustand when the screen needs memory.",
  },
  {
    index: "02",
    title: "Tests before the handoff",
    body: "The features on Epic & Issue Templates, Recurring Tasks for Jira ship with 100% unit coverage. Jest is part of the work, not a pass that happens later.",
  },
  {
    index: "03",
    title: "The report that comes in after",
    body: "I take customer-reported bugs with support. A marketplace app stays reliable because someone is still there after the release.",
  },
] as const;

export const roles = [
  { when: "2024 — Now", place: "AppsDelivered", title: "Senior Full Stack Developer" },
  { when: "2023 — 2024", place: "Fifth Dimensions", title: "Frontend Developer" },
  { when: "2023", place: "IVAS", title: "Frontend Developer" },
  { when: "2020 — 2023", place: "Orbita for Contracting", title: "Architectural Site Engineer" },
] as const;

export const specs = [
  { label: "Languages", value: "TypeScript, JavaScript, HTML, CSS" },
  { label: "Product", value: "React, Next.js, Tailwind, Atlaskit, Zustand" },
  { label: "Server", value: "Node.js, Atlassian Forge, Jira Cloud" },
  { label: "Quality", value: "Jest, unit testing, SonarQube" },
  { label: "Also shipped", value: "Angular, Bootstrap, Material UI, Umbraco, Figma" },
] as const;

export const marketplaceUrl =
  "https://marketplace.atlassian.com/apps/1220662/epic-issue-templates-recurring-tasks-for-jira";

export const caseStudy = {
  title: "Epic & Issue Templates, Recurring Tasks for Jira",
  company: "AppsDelivered",
  dates: "Apr 2024 — Present",
  role: "Senior Full Stack Developer, remote for a US team",
  numbers: [
    { value: "4.9/5", label: "Marketplace rating", note: "from 56 reviewers" },
    { value: "20+", label: "Full stack features shipped", note: "React screen to Node API" },
    { value: "100%", label: "Unit test coverage", note: "on every feature I ship" },
    { value: "+40%", label: "SonarQube maintainability", note: "after refactoring legacy code" },
  ],
  sections: [
    {
      heading: "The product",
      body: "A Forge-based Atlassian Marketplace app that lets Jira teams create epics and issues from templates and schedule recurring tasks. It holds Cloud Fortified status, Atlassian's highest bar for security and reliability, and it has paying customers.",
    },
    {
      heading: "What I own",
      body: "Features end to end: the React and Atlaskit screens, the state in Zustand, and the Node.js resolvers on Atlassian Forge behind them. I also redesigned key screens so the app is easier to use.",
    },
    {
      heading: "How it ships",
      body: "Every feature leaves with full unit coverage in Jest. Refactoring the legacy codebase lifted SonarQube maintainability by 40%, so new work lands on a cleaner structure.",
    },
    {
      heading: "After the release",
      body: "I work with support on customer-reported bugs, from diagnosis to fix, which keeps the app stable for the teams who pay for it.",
    },
  ],
  stack: ["React", "Node.js", "TypeScript", "Atlassian Forge", "Atlaskit", "Zustand", "Jest", "SonarQube"],
} as const;
