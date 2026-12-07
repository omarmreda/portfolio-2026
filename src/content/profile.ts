export const profile = {
  name: "Omar Reda",
  initials: "OR",
  role: "Senior Full Stack Developer",
  stack: "React · Node.js · TypeScript",
  location: "Cairo, Egypt",
  phoneDisplay: "+20 109 440 7154",
  phoneHref: "tel:+201094407154",
  email: "omarmreda95@gmail.com",
  phone: "+201094407154",
  phoneLabel: "+20 109 440 7154",
  timezone: "Africa/Cairo",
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
  "Project inquiry — Omar Reda",
)}`;

export const nav = [
  { href: "#work", label: "Work" },
  { href: "#practice", label: "Practice" },
  { href: "#about", label: "About" },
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
    index: "01",
    title: "Epic & Issue Templates, Recurring Tasks for Jira",
    meta: "AppsDelivered · Remote, United States · Apr 2024 — Present",
    role: "Senior Full Stack Developer",
    summary:
      "A Cloud Fortified Atlassian Marketplace app for Jira. I own the feature from the React screen to the Node API, redesign the flows people use, and fix what paying customers report.",
    stack: ["React", "Node.js", "TypeScript", "Forge", "Atlaskit", "Zustand", "Jest"],
    href: "https://marketplace.atlassian.com/apps/1220662/epic-issue-templates-recurring-tasks-for-jira",
    hrefLabel: "Marketplace",
  },
  {
    index: "02",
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
    index: "03",
    title: "IVAS",
    meta: "Cairo · Apr 2023 — Dec 2023",
    role: "Frontend Developer",
    summary:
      "Designed and built ivas.com.eg for a digital services company working across Egypt, Kuwait, and the UAE, and the frontend of a skydiving agency platform.",
    stack: ["React", "Next.js", "Angular", "Tailwind"],
    href: "https://ivas.com.eg",
    hrefLabel: "ivas.com.eg",
  },
  {
    index: "04",
    title: "Skydive Pharaohs",
    meta: "Proposal · initial website",
    role: "Frontend Developer",
    summary:
      "A proposal and initial website for a Cairo skydiving company. It introduces skydiving, paramotors, paragliding, and microlight, plus events, a gallery, and a booking contact.",
    stack: ["Angular", "Tailwind"],
    href: "https://skydivepharaohs2.vercel.app/",
    hrefLabel: "View proposal",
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
