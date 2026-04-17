# Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a personal portfolio site with project showcase pages (from markdown), Substack writing feed (from RSS), and a minimal home page.

**Architecture:** Next.js App Router with static generation. Project content lives as markdown files parsed with `gray-matter` and `remark` at build time. Substack posts fetched via RSS with ISR revalidation. Hybrid typography system: DM Serif Display for display type, Space Grotesk for body, Space Mono for labels/nav.

**Tech Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS 4, gray-matter, remark + remark-html, lucide-react

---

## File Structure

```
portfolio/
├── content/
│   └── projects/
│       └── spoke.md                  # Sample project markdown
├── public/
│   └── images/
│       └── projects/
│           └── spoke.png             # Sample thumbnail (placeholder)
├── src/
│   ├── app/
│   │   ├── layout.tsx                # Root layout: fonts, nav, base styles
│   │   ├── page.tsx                  # Home page
│   │   ├── globals.css               # Tailwind imports + custom type/color tokens
│   │   ├── projects/
│   │   │   ├── page.tsx              # Projects grid
│   │   │   └── [slug]/
│   │   │       └── page.tsx          # Project detail (dynamic route)
│   │   └── writing/
│   │       └── page.tsx              # Writing grid (Substack RSS)
│   ├── components/
│   │   ├── nav.tsx                   # Top navigation bar
│   │   ├── project-card.tsx          # Card used in projects grid
│   │   └── writing-card.tsx          # Card used in writing grid
│   └── lib/
│       ├── projects.ts               # Read/parse markdown files from content/projects/
│       └── substack.ts               # Fetch + parse Substack RSS feed
├── tailwind.config.ts
├── tsconfig.json
├── next.config.ts
└── package.json
```

---

### Task 1: Project Scaffolding

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `tailwind.config.ts`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`

- [ ] **Step 1: Initialize Next.js project**

Run from the `portfolio/` directory:

```bash
cd "/Users/michellefitzpatrick/Claude projects/portfolio"
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --turbopack
```

Accept defaults. This creates the full scaffolding.

- [ ] **Step 2: Install content dependencies**

```bash
npm install gray-matter remark remark-html lucide-react
```

- [ ] **Step 3: Install Google Fonts via next/font**

Replace `src/app/layout.tsx` with:

```tsx
import type { Metadata } from "next";
import { DM_Serif_Display, Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dm-serif",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Michelle Fitzpatrick",
  description: "Product manager building things with AI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${dmSerif.variable} ${spaceGrotesk.variable} ${spaceMono.variable}`}
    >
      <body className="bg-page text-primary font-body antialiased">
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 4: Set up globals.css with design tokens**

Replace `src/app/globals.css` with:

```css
@import "tailwindcss";

@theme {
  --color-page: #F5F5F5;
  --color-surface: #FFFFFF;
  --color-border: #E8E8E8;
  --color-border-hover: #CCCCCC;
  --color-primary: #1A1A1A;
  --color-secondary: #999999;

  --font-serif: var(--font-dm-serif), "Georgia", serif;
  --font-body: var(--font-space-grotesk), "DM Sans", system-ui, sans-serif;
  --font-mono: var(--font-space-mono), "JetBrains Mono", monospace;
}
```

- [ ] **Step 5: Set up tailwind.config.ts**

Replace `tailwind.config.ts` with:

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {},
  plugins: [],
};

export default config;
```

- [ ] **Step 6: Replace home page with placeholder**

Replace `src/app/page.tsx` with:

```tsx
export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <h1 className="font-serif text-5xl text-primary">Michelle Fitzpatrick</h1>
    </main>
  );
}
```

- [ ] **Step 7: Verify it runs**

```bash
npm run dev
```

Open `http://localhost:3000`. Verify: off-white background, name in DM Serif Display, centered.

- [ ] **Step 8: Commit**

```bash
git add .
git commit -m "feat: scaffold Next.js project with fonts and design tokens"
```

---

### Task 2: Navigation Component

**Files:**
- Create: `src/components/nav.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Create nav component**

Create `src/components/nav.tsx`:

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/writing", label: "Writing" },
  { href: "/#about", label: "About" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center justify-between px-8 py-6 max-w-5xl mx-auto">
      <Link href="/" className="font-serif text-xl text-primary no-underline">
        Michelle Fitzpatrick
      </Link>
      <div className="flex gap-6">
        {links.map(({ href, label }) => {
          const isActive =
            href === "/#about"
              ? false
              : pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={`font-mono text-[10px] uppercase tracking-[0.06em] no-underline transition-colors duration-200 ${
                isActive
                  ? "text-primary border-b border-primary pb-0.5"
                  : "text-secondary hover:text-primary"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
```

- [ ] **Step 2: Add nav to root layout**

In `src/app/layout.tsx`, import and add `<Nav />` inside `<body>`, above `{children}`:

```tsx
import { Nav } from "@/components/nav";
```

Update the body content to:

```tsx
<body className="bg-page text-primary font-body antialiased">
  <Nav />
  <main>{children}</main>
</body>
```

- [ ] **Step 3: Verify**

Run `npm run dev`. Verify: name on the left in serif, three nav links on the right in Space Mono caps. Links highlight on hover.

- [ ] **Step 4: Commit**

```bash
git add src/components/nav.tsx src/app/layout.tsx
git commit -m "feat: add navigation component"
```

---

### Task 3: Home Page

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Build the home page**

Replace `src/app/page.tsx` with:

```tsx
export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-8">
      {/* Hero */}
      <section className="pt-24 pb-16">
        <h1 className="font-serif text-5xl text-primary mb-4">
          Michelle Fitzpatrick
        </h1>
        <p className="font-body font-light text-base text-secondary max-w-lg leading-relaxed">
          Product manager exploring what you can build with AI. These are the
          things I&apos;ve made.
        </p>
      </section>

      {/* About */}
      <section id="about" className="py-16">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-secondary block mb-4">
          About
        </span>
        <p className="font-body font-light text-base text-primary max-w-lg leading-relaxed">
          I&apos;m a product manager who builds things on the side to understand
          what&apos;s possible. Most of these projects were built with AI tools
          — they&apos;re explorations, not production software.
        </p>
      </section>

      {/* Bottom links */}
      <section className="py-16 border-t border-border">
        <div className="flex gap-6">
          <a
            href="https://shelliefitzpatrick.substack.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] uppercase tracking-[0.06em] text-secondary hover:text-primary transition-colors duration-200 no-underline"
          >
            Substack
          </a>
          <a
            href="https://linkedin.com/in/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] uppercase tracking-[0.06em] text-secondary hover:text-primary transition-colors duration-200 no-underline"
          >
            LinkedIn
          </a>
          <a
            href="mailto:"
            className="font-mono text-[10px] uppercase tracking-[0.06em] text-secondary hover:text-primary transition-colors duration-200 no-underline"
          >
            Email
          </a>
        </div>
      </section>
    </div>
  );
}
```

Note: the LinkedIn URL and email are placeholders — you'll fill in your real links.

- [ ] **Step 2: Verify**

Run `npm run dev`. Verify: hero with name in serif + subtitle, about section with label, bottom links row. All on off-white background.

- [ ] **Step 3: Commit**

```bash
git add src/app/page.tsx
git commit -m "feat: build home page with hero, about, and links"
```

---

### Task 4: Project Content Library

**Files:**
- Create: `src/lib/projects.ts`, `content/projects/spoke.md`, `public/images/projects/.gitkeep`

- [ ] **Step 1: Create the project parser**

Create `src/lib/projects.ts`:

```ts
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const projectsDir = path.join(process.cwd(), "content/projects");

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  thumbnail: string;
  tags: string[];
  url?: string;
  date: string;
  status: "shipped" | "in progress" | "exploration";
  content: string;
};

export function getAllProjects(): Omit<Project, "content">[] {
  const files = fs.readdirSync(projectsDir).filter((f) => f.endsWith(".md"));

  const projects = files.map((filename) => {
    const slug = filename.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(projectsDir, filename), "utf-8");
    const { data } = matter(raw);

    return {
      slug,
      title: data.title,
      subtitle: data.subtitle,
      thumbnail: data.thumbnail,
      tags: data.tags ?? [],
      url: data.url,
      date: data.date,
      status: data.status,
    };
  });

  return projects.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getProject(slug: string): Promise<Project | null> {
  const filePath = path.join(projectsDir, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content: rawContent } = matter(raw);

  const result = await remark().use(html, { sanitize: false }).process(rawContent);

  return {
    slug,
    title: data.title,
    subtitle: data.subtitle,
    thumbnail: data.thumbnail,
    tags: data.tags ?? [],
    url: data.url,
    date: data.date,
    status: data.status,
    content: result.toString(),
  };
}

export function getAllProjectSlugs(): string[] {
  return fs
    .readdirSync(projectsDir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}
```

- [ ] **Step 2: Create a sample project markdown file**

Create `content/projects/spoke.md`:

```markdown
---
title: "Spoke"
subtitle: "Voice-first task manager"
thumbnail: "/images/projects/spoke.png"
tags: ["iOS", "SwiftUI", "AI"]
date: "2026-03"
status: "shipped"
---

Spoke is a voice-first task manager for iOS. You speak your tasks naturally and it parses them into structured items with tags, due dates, and subtasks.

Built with SwiftUI, SwiftData, and Claude Haiku for natural language parsing.

![Tasks view](/images/projects/spoke-detail.png)
```

- [ ] **Step 3: Create images directory**

```bash
mkdir -p "/Users/michellefitzpatrick/Claude projects/portfolio/public/images/projects"
touch "/Users/michellefitzpatrick/Claude projects/portfolio/public/images/projects/.gitkeep"
```

- [ ] **Step 4: Commit**

```bash
git add src/lib/projects.ts content/projects/spoke.md public/images/projects/.gitkeep
git commit -m "feat: add project content parser and sample markdown"
```

---

### Task 5: Project Card Component + Projects Grid Page

**Files:**
- Create: `src/components/project-card.tsx`, `src/app/projects/page.tsx`

- [ ] **Step 1: Create the project card component**

Create `src/components/project-card.tsx`:

```tsx
import Image from "next/image";
import Link from "next/link";

type Props = {
  slug: string;
  title: string;
  subtitle: string;
  thumbnail: string;
  status: "shipped" | "in progress" | "exploration";
};

export function ProjectCard({ slug, title, subtitle, thumbnail, status }: Props) {
  return (
    <Link
      href={`/projects/${slug}`}
      className="block bg-surface border border-border hover:border-border-hover transition-colors duration-200 no-underline group"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={thumbnail}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <h3 className="font-body text-sm text-primary">{title}</h3>
        <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-secondary mt-1">
          {subtitle}
        </p>
        {status && (
          <span className="inline-block mt-2 font-mono text-[10px] uppercase tracking-[0.06em] text-secondary border border-border px-2 py-0.5">
            {status}
          </span>
        )}
      </div>
    </Link>
  );
}
```

- [ ] **Step 2: Create the projects grid page**

Create `src/app/projects/page.tsx`:

```tsx
import { getAllProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/project-card";

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="max-w-5xl mx-auto px-8 py-16">
      <h1 className="font-serif text-4xl text-primary mb-2">Projects</h1>
      <p className="font-body font-light text-base text-secondary mb-12">
        Things I&apos;ve built, mostly with AI.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            slug={project.slug}
            title={project.title}
            subtitle={project.subtitle}
            thumbnail={project.thumbnail}
            status={project.status}
          />
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Verify**

Run `npm run dev`. Navigate to `/projects`. Verify: page title in serif, one card for Spoke with thumbnail placeholder (image will be missing — that's fine), title, subtitle, and status pill.

- [ ] **Step 4: Commit**

```bash
git add src/components/project-card.tsx src/app/projects/page.tsx
git commit -m "feat: add project card component and projects grid page"
```

---

### Task 6: Project Detail Page

**Files:**
- Create: `src/app/projects/[slug]/page.tsx`

- [ ] **Step 1: Create the dynamic project detail page**

Create `src/app/projects/[slug]/page.tsx`:

```tsx
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getProject, getAllProjectSlugs } from "@/lib/projects";

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Michelle Fitzpatrick`,
    description: project.subtitle,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  return (
    <div className="max-w-[680px] mx-auto px-8 py-16">
      <Link
        href="/projects"
        className="font-mono text-[10px] uppercase tracking-[0.06em] text-secondary hover:text-primary transition-colors duration-200 no-underline mb-8 inline-block"
      >
        &larr; Back to projects
      </Link>

      {/* Header */}
      <h1 className="font-serif text-4xl text-primary mb-2">{project.title}</h1>
      <p className="font-body font-light text-base text-secondary mb-4">
        {project.subtitle}
      </p>
      <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.06em] text-secondary mb-6">
        <span>{project.date}</span>
        <span className="border border-border px-2 py-0.5">{project.status}</span>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-primary hover:opacity-70 transition-opacity duration-200 no-underline"
          >
            View Project
            <ArrowUpRight size={12} strokeWidth={1.5} />
          </a>
        )}
      </div>
      <hr className="border-border mb-8" />

      {/* Body */}
      <div
        className="prose-portfolio"
        dangerouslySetInnerHTML={{ __html: project.content }}
      />
    </div>
  );
}
```

- [ ] **Step 2: Add prose-portfolio styles to globals.css**

Append to `src/app/globals.css`:

```css
.prose-portfolio {
  font-family: var(--font-body);
  font-weight: 300;
  font-size: 1rem;
  line-height: 1.7;
  color: var(--color-primary);
}

.prose-portfolio p {
  margin-bottom: 1.5rem;
}

.prose-portfolio img {
  width: 100%;
  border-radius: 4px;
  margin: 2rem 0;
}

.prose-portfolio h2 {
  font-family: var(--font-body);
  font-weight: 400;
  font-size: 1.25rem;
  margin-top: 2.5rem;
  margin-bottom: 1rem;
}

.prose-portfolio h3 {
  font-family: var(--font-body);
  font-weight: 400;
  font-size: 1.1rem;
  margin-top: 2rem;
  margin-bottom: 0.75rem;
}

.prose-portfolio a {
  color: var(--color-primary);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.prose-portfolio a:hover {
  opacity: 0.7;
}

.prose-portfolio code {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  padding: 0.125rem 0.375rem;
  border-radius: 2px;
}

.prose-portfolio pre {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  padding: 1rem;
  overflow-x: auto;
  margin: 1.5rem 0;
  border-radius: 4px;
}

.prose-portfolio pre code {
  background: none;
  border: none;
  padding: 0;
}
```

- [ ] **Step 3: Verify**

Run `npm run dev`. Navigate to `/projects/spoke`. Verify: back link, title in serif, subtitle, metadata row with date and status, horizontal rule, markdown body rendered below.

- [ ] **Step 4: Commit**

```bash
git add src/app/projects/\[slug\]/page.tsx src/app/globals.css
git commit -m "feat: add project detail page with markdown rendering"
```

---

### Task 7: Substack RSS Library

**Files:**
- Create: `src/lib/substack.ts`

- [ ] **Step 1: Create the Substack RSS fetcher**

Create `src/lib/substack.ts`:

```ts
export type SubstackPost = {
  title: string;
  link: string;
  date: string;
  coverImage: string | null;
};

export async function getSubstackPosts(): Promise<SubstackPost[]> {
  try {
    const res = await fetch("https://shelliefitzpatrick.substack.com/feed", {
      next: { revalidate: 3600 },
    });

    if (!res.ok) return [];

    const xml = await res.text();
    return parseRSS(xml);
  } catch {
    return [];
  }
}

function parseRSS(xml: string): SubstackPost[] {
  const items: SubstackPost[] = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  let match;

  while ((match = itemRegex.exec(xml)) !== null) {
    const itemXml = match[1];

    const title = extractTag(itemXml, "title");
    const link = extractTag(itemXml, "link");
    const pubDate = extractTag(itemXml, "pubDate");

    // Extract cover image from enclosure or media:content
    let coverImage: string | null = null;
    const enclosureMatch = itemXml.match(/<enclosure[^>]+url="([^"]+)"[^>]*type="image/);
    if (enclosureMatch) {
      coverImage = enclosureMatch[1];
    } else {
      const mediaMatch = itemXml.match(/<media:content[^>]+url="([^"]+)"/);
      if (mediaMatch) {
        coverImage = mediaMatch[1];
      } else {
        // Fall back to first image in content
        const contentMatch = itemXml.match(/<content:encoded>([\s\S]*?)<\/content:encoded>/);
        if (contentMatch) {
          const imgMatch = contentMatch[1].match(/<img[^>]+src="([^"]+)"/);
          if (imgMatch) {
            coverImage = imgMatch[1];
          }
        }
      }
    }

    if (title && link) {
      items.push({
        title,
        link,
        date: pubDate
          ? new Date(pubDate).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
            })
          : "",
        coverImage,
      });
    }
  }

  return items;
}

function extractTag(xml: string, tag: string): string {
  // Handle CDATA sections
  const cdataMatch = xml.match(
    new RegExp(`<${tag}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>`)
  );
  if (cdataMatch) return cdataMatch[1].trim();

  const match = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`));
  return match ? match[1].trim() : "";
}
```

- [ ] **Step 2: Verify the feed is accessible**

```bash
curl -s "https://shelliefitzpatrick.substack.com/feed" | head -50
```

If this returns XML, the feed URL is correct. If it returns an error or redirect, we'll need to adjust the URL.

- [ ] **Step 3: Commit**

```bash
git add src/lib/substack.ts
git commit -m "feat: add Substack RSS feed parser"
```

---

### Task 8: Writing Card Component + Writing Page

**Files:**
- Create: `src/components/writing-card.tsx`, `src/app/writing/page.tsx`

- [ ] **Step 1: Create the writing card component**

Create `src/components/writing-card.tsx`:

```tsx
import { ArrowUpRight } from "lucide-react";

type Props = {
  title: string;
  date: string;
  coverImage: string | null;
  link: string;
};

export function WritingCard({ title, date, coverImage, link }: Props) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-surface border border-border hover:border-border-hover transition-colors duration-200 no-underline group"
    >
      {coverImage ? (
        <div className="relative aspect-[16/10] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={coverImage}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className="aspect-[16/10]" />
      )}
      <div className="p-4">
        <h3 className="font-body text-sm text-primary inline-flex items-center gap-1.5">
          {title}
          <ArrowUpRight
            size={12}
            strokeWidth={1.5}
            className="text-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          />
        </h3>
        <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-secondary mt-1">
          {date}
        </p>
      </div>
    </a>
  );
}
```

- [ ] **Step 2: Create the writing page**

Create `src/app/writing/page.tsx`:

```tsx
import { getSubstackPosts } from "@/lib/substack";
import { WritingCard } from "@/components/writing-card";

export const revalidate = 3600;

export default async function WritingPage() {
  const posts = await getSubstackPosts();

  return (
    <div className="max-w-5xl mx-auto px-8 py-16">
      <h1 className="font-serif text-4xl text-primary mb-2">Writing</h1>
      <div className="flex items-baseline gap-4 mb-12">
        <p className="font-body font-light text-base text-secondary">
          Notes on building things with AI.
        </p>
        <a
          href="https://shelliefitzpatrick.substack.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[10px] uppercase tracking-[0.06em] text-secondary hover:text-primary transition-colors duration-200 no-underline whitespace-nowrap"
        >
          Subscribe on Substack
        </a>
      </div>

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {posts.map((post) => (
            <WritingCard
              key={post.link}
              title={post.title}
              date={post.date}
              coverImage={post.coverImage}
              link={post.link}
            />
          ))}
        </div>
      ) : (
        <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-secondary">
          No posts yet.
        </p>
      )}
    </div>
  );
}
```

- [ ] **Step 3: Verify**

Run `npm run dev`. Navigate to `/writing`. Verify: page title in serif, subtitle + subscribe link, grid of cards from Substack feed with cover images, titles, dates. Cards open Substack in new tab. External link icon appears on hover.

- [ ] **Step 4: Commit**

```bash
git add src/components/writing-card.tsx src/app/writing/page.tsx
git commit -m "feat: add writing page with Substack RSS integration"
```

---

### Task 9: Responsive Polish + Final Verification

**Files:**
- Modify: `src/components/nav.tsx` (mobile nav adjustments)

- [ ] **Step 1: Add mobile-friendly nav spacing**

In `src/components/nav.tsx`, update the outer `<nav>` element classes to reduce padding on small screens:

```tsx
<nav className="flex items-center justify-between px-6 sm:px-8 py-6 max-w-5xl mx-auto">
```

Update the links container gap for small screens:

```tsx
<div className="flex gap-4 sm:gap-6">
```

- [ ] **Step 2: Verify all pages at mobile width**

Run `npm run dev`. Open browser DevTools and check at 375px width:
- Home: hero text wraps cleanly, about section readable, bottom links wrap if needed
- Projects: single column grid, cards full width
- Project detail: readable at narrow width, images scale down
- Writing: single column grid, cards full width

- [ ] **Step 3: Verify all pages at desktop width (1280px)**

- Home: comfortable whitespace, nothing stretches beyond `max-w-5xl`
- Projects: 3-column grid, even card sizes
- Writing: 3-column grid, matching project grid
- Navigation: name on left, links on right, no overlap

- [ ] **Step 4: Run production build**

```bash
npm run build
```

Verify: no build errors. All routes are statically generated (check output for "○" markers next to routes).

- [ ] **Step 5: Commit**

```bash
git add .
git commit -m "feat: responsive polish and build verification"
```

---

### Task 10: Deploy to Vercel

- [ ] **Step 1: Add .gitignore entries**

Verify `.gitignore` includes (these should already be there from create-next-app):

```
node_modules/
.next/
```

Add if missing:

```
.superpowers/
```

- [ ] **Step 2: Push to GitHub**

```bash
cd "/Users/michellefitzpatrick/Claude projects/portfolio"
gh repo create portfolio --public --source=. --remote=origin --push
```

- [ ] **Step 3: Deploy via Vercel CLI or dashboard**

```bash
npx vercel --yes
```

This will prompt for Vercel login if needed, then deploy. Note the URL it returns.

- [ ] **Step 4: Verify deployed site**

Open the Vercel URL. Check all routes work: home, projects, project detail, writing. Verify Substack posts are loading.

- [ ] **Step 5: Commit any Vercel config changes**

```bash
git add .
git commit -m "chore: add Vercel deployment config"
```
