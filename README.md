# Portfolio

Personal portfolio site. Next.js, TypeScript, Tailwind CSS.

**Live:** https://portfolio-gamma-eight-uprmmsu2m9.vercel.app

## Running locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Updating content

### Add a project

1. Add a markdown file to `content/projects/`:

```markdown
---
title: "Project Name"
subtitle: "One-line description"
thumbnail: "/images/projects/your-image.png"
tags: ["Tag1", "Tag2"]
date: "2026-04"
status: "shipped"
---

Your writeup here. Use regular markdown for paragraphs, images, links.

![Screenshot](/images/projects/screenshot.png)
```

2. Add your thumbnail and any images to `public/images/projects/`.

3. Push to `main` -- Vercel auto-deploys.

**Status options:** `shipped`, `in progress`, `exploration`

**Optional fields:** `url` (link to live project)

### Write-up style

**Write it as prose, not a form.** A few paragraphs that read like you telling someone about it. `pokemon-dodge.md` and `flight-timeline.md` are the reference examples.

Across those paragraphs, cover roughly:

- what the problem was, or what you were curious about
- what you built, and how it works
- what you learned on the way
- what you'd take away from it — including why it isn't released, if it isn't

**Don't turn those into headings.** A page that runs `## The problem` / `## How I built it` reads like a filled-in template, and every project ends up looking identical. Let the writing flow and cover them in whatever order the story wants.

Two things that are fine to keep consistent: a screenshot part-way through, and a short bold **Tech stack:** line at the end where it's worth naming.

### Update your links

Edit `src/app/page.tsx` -- fill in your real LinkedIn URL and email address in the bottom links section.

### Writing page

The `/writing` page auto-pulls from your Substack RSS feed. New posts appear within an hour of publishing. No action needed.

## Deployment

Pushes to `main` on GitHub trigger automatic Vercel deployments. No manual deploy step required.
