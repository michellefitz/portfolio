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

### Update your links

Edit `src/app/page.tsx` -- fill in your real LinkedIn URL and email address in the bottom links section.

### Writing page

The `/writing` page auto-pulls from your Substack RSS feed. New posts appear within an hour of publishing. No action needed.

## Deployment

Pushes to `main` on GitHub trigger automatic Vercel deployments. No manual deploy step required.
