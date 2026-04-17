# Portfolio Website — Design Spec

## Overview

A personal portfolio site for Michelle Fitzpatrick, a product manager showcasing AI-built personal projects and Substack writing. Simple, editorial, mostly grayscale. Three routes, statically generated with Next.js on Vercel.

## Site Structure

| Route | Purpose |
|-------|---------|
| `/` | Home — name, short intro, about section anchored at `#about`, bottom links |
| `/projects` | Grid of project cards linking to detail pages |
| `/projects/[slug]` | Project detail rendered from markdown |
| `/writing` | Grid of Substack post cards, each linking out to Substack |

## Tech Stack

- **Framework:** Next.js (App Router), TypeScript, Tailwind CSS 4
- **Content:** Markdown files in `content/projects/` with frontmatter, rendered via `next-mdx-remote` or `gray-matter` + `remark`
- **Substack:** RSS feed fetched at build time from `shelliefitzpatrick.substack.com/feed`, ISR revalidation every hour
- **Deployment:** Vercel, default subdomain (`michellefitzpatrick.vercel.app` or similar)
- **Package manager:** npm

## Visual Design System

### Typography

| Role | Font | Weight | Size/Style |
|------|------|--------|------------|
| Name / page titles | DM Serif Display | 400 | 36px (page titles), 48px (home hero) |
| Body / project titles | Space Grotesk | 300, 400 | 14-16px |
| Nav / labels / metadata | Space Mono | 400 | 10-11px, ALL CAPS, letter-spacing 0.06-0.08em |

### Color (Light Mode Only)

| Token | Value | Usage |
|-------|-------|-------|
| Page background | `#F5F5F5` | Off-white base |
| Card/surface | `#FFFFFF` | Cards, elevated surfaces |
| Border | `#E8E8E8` | Card borders, dividers |
| Border hover | `#CCCCCC` | Card hover state |
| Primary text | `#1A1A1A` | Headings, body text |
| Secondary text | `#999999` | Labels, dates, subtitles, nav |
| Active nav | `#1A1A1A` | Underline indicator, `1px solid` |

No dark mode in v1.

### Spacing

8px base grid. Key spacing values:
- Within cards: 8-16px
- Between cards (grid gap): 16-20px
- Between sections: 48-64px
- Hero breathing room: 96px+

### Interactions

- Card hover: border shifts to `#CCCCCC`, subtle opacity change
- No scale transforms, shadows, or bounce
- Fade transitions only, 150-250ms ease-out
- Nav links: opacity or color shift on hover

## Page Designs

### Home (`/`)

**Nav bar:** Name on left (DM Serif Display, links to `/`). Three links on right in Space Mono caps: PROJECTS, WRITING, ABOUT. ABOUT anchor-scrolls to `#about`.

**Hero area:** 96px+ vertical space. Name large in DM Serif Display. One or two sentences below in Space Grotesk Light describing what she does.

**About section (`#about`):** Space Mono caps "ABOUT" label. A few sentences about background. No headshot. Intentionally minimal.

**Bottom:** Small row of links (email, LinkedIn, Substack) in Space Mono caps, secondary color. Not a full footer.

### Projects (`/projects`)

**Header:** "Projects" in DM Serif Display. One-liner below in Space Grotesk.

**Grid:** 3 columns desktop, 2 tablet, 1 mobile. Cards are white on off-white, thin `#E8E8E8` border.

**Each card:**
- Thumbnail image, top of card, ~16:10 aspect ratio, object-fit cover
- Title in Space Grotesk Regular
- Subtitle in Space Mono caps, secondary color
- Optional status pill ("SHIPPED", "IN PROGRESS") — Space Mono caps, 10px, text with subtle border

**No filtering or search in v1.**

### Project Detail (`/projects/[slug]`)

**Layout:** Single column, max-width ~680px, centered.

**Header:**
- Title in DM Serif Display
- Subtitle in Space Grotesk Light, secondary color
- Metadata row in Space Mono caps: date, status, optional "VIEW PROJECT" external link
- Thin `#E8E8E8` rule below header

**Body:** Markdown rendered with Space Grotesk paragraphs, proper spacing. Images/GIFs full column width, 4px border radius. Code blocks in Space Mono.

**Navigation:** "Back to projects" link in Space Mono caps.

### Writing (`/writing`)

**Header:** "Writing" in DM Serif Display. One-liner below. "Subscribe on Substack" link in Space Mono caps, opens Substack.

**Grid:** Same layout as projects grid. Same card style.

**Each card:**
- Cover image from RSS feed (same aspect ratio as project cards)
- Title in Space Grotesk Regular
- Date in Space Mono caps, secondary color
- No excerpt
- External link indicator (Lucide arrow-up-right, 1.5px stroke)

**Card click:** Opens Substack post in new tab.

**No cover image fallback:** Card shows title and date with extra padding. No placeholder graphic.

## Project Content Model

Markdown files in `content/projects/`:

```markdown
---
title: "Spoke"
subtitle: "Voice-first task manager"
thumbnail: "/images/projects/spoke.png"
tags: ["iOS", "SwiftUI", "AI"]
url: "https://..."          # optional — link to live project
date: "2026-03"
status: "shipped"           # "shipped" | "in progress" | "exploration"
---

Writeup body in markdown. Images referenced from public/images/projects/.
```

- Images/GIFs stored in `public/images/projects/`
- Projects sorted by `date` descending

## Substack Integration

- RSS feed: `shelliefitzpatrick.substack.com/feed`
- Fetched at build time in a server component
- ISR revalidation: `revalidate = 3600` (1 hour)
- Extracts: title, subtitle, publication date, cover image URL, post link
- Failure fallback: renders last successfully fetched data, no error state shown

## Out of Scope (v1)

- Dark mode
- Project filtering/search
- Full Substack content mirroring
- CMS / admin UI
- Custom domain
- Analytics
- Contact form
