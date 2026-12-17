# KnowledgeBase

A personal knowledge base for browsing notes, cheatsheets, flashcards, and quizzes — built as a Next.js static site and deployed to GitHub Pages.

## Features

- Browse projects and topics through a clean two-column layout
- Collapsible topic tree with Notes, Flashcards, and Quiz content types
- Markdown-based content — no database, no CMS
- Fully static — deploys to GitHub Pages with zero server costs

## Tech Stack

- **Next.js 14** (App Router, static export)
- **Tailwind CSS v4** + **shadcn/ui**
- **gray-matter** + **remark** for markdown parsing
- **GitHub Actions** for CI/CD to GitHub Pages

## Content Structure

Add markdown files under `content/` following this structure:

```
content/
  {Project}/
    {Topic}/
      notes.md
      flashcards.md
      quizzes.md
      {SubTopic}/
        notes.md
        flashcards.md
        quizzes.md
```

Each file should start with frontmatter:

```md
---
title: Your Title
description: Optional subtitle
---

Your content here...
```

Only the files you create appear in the UI — all three content types are optional per topic.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

The static output is written to `out/`.

## Deployment

The site deploys automatically to GitHub Pages on every push to `main`.

**One-time setup:**
1. Go to your repo → **Settings → Pages**
2. Set the source to **GitHub Actions**

After that, every push to `main` triggers the workflow and publishes the site.
