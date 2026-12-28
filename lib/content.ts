export interface InlineLink {
  /** Visible link text. Lowercase, terse. */
  label: string
  href: string
  /** Opens in a new tab with noopener/noreferrer. Omit for mailto and same-origin links. */
  external?: boolean
  /** Visually hidden suffix so the accessible name stands on its own out of context. */
  hint?: string
}

export interface Demo {
  /** Animated GIF. */
  src: string
  /** Static frame shown instead when prefers-reduced-motion is set. */
  still: string
  width: number
  height: number
  alt: string
}

export interface Project {
  name: string
  description: string
  stack: string[]
  links: InlineLink[]
  /** One muted line of evidence: releases, CI, coverage. */
  proof?: string
  demo?: Demo
}

export interface Article {
  title: string
  href: string
  /** Where it was published. */
  source: string
  /** ISO date, for the time element. */
  date: string
  dateLabel: string
}

export interface NavItem {
  /** Matches the id of the section it points at. */
  id: string
  label: string
}

export interface StackGroup {
  label: string
  items: string[]
}

export type SocialIcon = "github" | "linkedin" | "x" | "mail"

/** A link shown as an icon only. */
export interface SocialLink {
  icon: SocialIcon
  /** Accessible name. */
  label: string
  /** Tooltip text. */
  title: string
  href: string
  /** Opens in a new tab with noopener/noreferrer. Omit for mailto. */
  external?: boolean
}

export const site = {
  url: "https://vikaspritam.vercel.app",
  name: "Vikas Pritam S",
  title: "Vikas Pritam S — Backend & Infrastructure",
  description:
    "Backend and infrastructure. I build services, developer tools, and the systems that run them.",
  email: "pritamsocrates@gmail.com",
} as const

export const hero = {
  name: "Vikas Pritam S",
  role: "Backend and infrastructure.",
  proof:
    "Built unbotch, a Go CLI shipped on Homebrew and Scoop. 3rd-year CS at SRM Chennai, looking for summer 2027 backend and infrastructure internships.",
  summary: "I build services, developer tools, and the systems that run them.",
} as const

export const resumeLink: InlineLink = {
  label: "Resume (PDF)",
  href: "/resume/resume.pdf",
  external: true,
}

/** In page order. */
export const navItems: NavItem[] = [
  { id: "work", label: "Work" },
  { id: "writing", label: "Writing" },
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
]

export const projects: Project[] = [
  {
    name: "unbotch",
    description:
      "Runs your project. When it fails, it works out why, checks the guess on your machine, offers a fix, and runs it again. Plain rules, no LLM, nothing leaves your laptop.",
    stack: ["Go", "CLI"],
    proof:
      "v0.6.0 on Homebrew, Scoop and an install script · CI on Windows, macOS and Linux · fixes or explains 51 of 62 known setup problems",
    demo: {
      src: "/unbotch-demo.gif",
      still: "/unbotch-demo.png",
      width: 860,
      height: 872,
      alt: "unbotch up on a project with no .env: it offers to create one, installs both parts, starts the server, then the client",
    },
    links: [
      {
        label: "site",
        href: "https://pritam-ago.github.io/unbotch/",
        external: true,
        hint: " for unbotch",
      },
      {
        label: "source",
        href: "https://github.com/pritam-ago/unbotch",
        external: true,
        hint: " for unbotch",
      },
    ],
  },
  {
    name: "Touchy Bandit",
    description:
      "Anonymous one-on-one chat with strangers. Go and WebSockets with Google sign-in, self-hosted on an Azure VM in Docker behind Caddy.",
    stack: ["Go", "WebSockets", "SQLite", "Docker", "Caddy", "Azure"],
    links: [
      {
        label: "live",
        href: "https://touchybandit.xyz",
        external: true,
        hint: " site for Touchy Bandit",
      },
    ],
  },
  {
    name: "drift",
    description:
      "Snapshot your dev Postgres, see which rows changed, put them back. No replication slot, no superuser.",
    stack: ["TypeScript", "PostgreSQL", "CLI"],
    links: [
      {
        label: "npm",
        href: "https://www.npmjs.com/package/@driftcli/drift",
        external: true,
        hint: " package for drift",
      },
      {
        label: "source",
        href: "https://github.com/pritam-ago/driftjs",
        external: true,
        hint: " for drift",
      },
    ],
  },
  {
    name: "Nunatak",
    description:
      "Offline question answering for polar field teams. Cites the document and page for every claim, and says so when the library doesn’t cover it. Built by a team of five at HackNorth 2026.",
    stack: ["Go", "Ollama", "HNSW", "BM25"],
    links: [
      {
        label: "source",
        href: "https://github.com/pritam-ago/nunatak",
        external: true,
        hint: " for Nunatak",
      },
    ],
  },
  {
    name: "TEXUS ’26",
    description:
      "Official site for SRM Ramapuram’s two-day campus fest — event listings, registration flow, and sponsor tiers.",
    stack: ["Next.js", "Supabase", "Tailwind"],
    links: [
      {
        label: "live",
        href: "https://texus26-one.vercel.app",
        external: true,
        hint: " site for TEXUS ’26",
      },
      {
        label: "source",
        href: "https://github.com/pritam-ago/texus26",
        external: true,
        hint: " for TEXUS ’26",
      },
    ],
  },
  {
    name: "purrl",
    description:
      "Ask your terminal where a file went, in your own words. Searches file names with local embeddings, so nothing leaves your machine.",
    stack: ["Rust", "SQLite", "Ollama"],
    links: [
      {
        label: "source",
        href: "https://github.com/pritam-ago/purrl",
        external: true,
        hint: " for purrl",
      },
    ],
  },
  {
    name: "File Management System",
    description:
      "Multi-tenant file and folder storage with per-user access control and S3-backed uploads.",
    stack: ["Node.js", "Express", "MongoDB", "AWS S3", "Next.js"],
    links: [
      {
        label: "source",
        href: "https://github.com/pritam-ago/filesystem",
        external: true,
        hint: " for File Management System",
      },
    ],
  },
]

export const articles: Article[] = [
  {
    title: "I got tired of setup errors, so I built a tool that fixes them without AI",
    href: "https://dev.to/coldpacket/i-got-tired-of-setup-errors-so-i-built-a-tool-that-fixes-them-without-ai-54jk",
    source: "dev.to",
    date: "2026-12-27",
    dateLabel: "December 2026",
  },
]

export const about: string[] = [
  "CS undergrad at SRM, Chennai, graduating in 2028. I’ve been writing code for about seven years, and most of what I enjoy sits behind the interface — request paths, data models, the parts that decide whether a thing holds up under load.",
  "Right now I’m going deeper into Go by writing a small Redis server from scratch: TCP, the wire protocol, expiry, persistence. Raft is next. I’d rather self-host a thing and understand it end to end than wire together someone else’s managed service, and I’m working toward backend, infrastructure and security.",
]

export const stackGroups: StackGroup[] = [
  { label: "Languages", items: ["Go", "TypeScript", "Rust", "Python", "JavaScript"] },
  { label: "Backend", items: ["Node.js", "Express", "Fiber", "REST", "WebSockets"] },
  { label: "Data", items: ["PostgreSQL", "MongoDB", "Prisma", "Redis"] },
  {
    label: "Infra",
    items: [
      "Docker",
      "Linux",
      "AWS",
      "Vercel",
      "Railway",
      "Git",
      "GitHub Actions",
      "Caddy",
      "Azure",
    ],
  },
]

export const contact = {
  blurb: "Open to backend and infrastructure internships and roles, and to talking about anything self-hosted.",
  email: site.email,
} as const

const githubLink: SocialLink = {
  icon: "github",
  label: "GitHub",
  title: "GitHub",
  href: "https://github.com/pritam-ago",
  external: true,
}

const emailLink: SocialLink = {
  icon: "mail",
  label: `email ${site.email}`,
  title: "Email",
  href: `mailto:${site.email}`,
}

export const socialLinks: SocialLink[] = [
  githubLink,
  {
    icon: "linkedin",
    label: "LinkedIn",
    title: "LinkedIn",
    href: "https://www.linkedin.com/in/vikas-pritam/",
    external: true,
  },
  {
    icon: "x",
    label: "X (coldpacket)",
    title: "X (coldpacket)",
    href: "https://x.com/coldpacket",
    external: true,
  },
]

/** The intro's row below lg. */
export const heroLinks: SocialLink[] = [githubLink, emailLink]

/** The left column's row on wide screens. */
export const sidebarLinks: SocialLink[] = [...socialLinks, emailLink]

export const footer = {
  copyright: "© 2026 Vikas Pritam S",
} as const
