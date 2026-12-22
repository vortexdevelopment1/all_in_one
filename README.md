# Unified Consumer Super App — Website

Marketing and informational website for the **Unified Consumer Super App**, introducing the platform vision and its 10 everyday consumer modules:

1. Meet
2. Circles
3. My Day
4. Home
5. Borrow & Lend
6. My Wardrobe
7. Check Warranty
8. Family
9. Neighbourhood
10. Explore & Ask

> **Scope Note:** This repository is strictly for the informational and marketing website. All interactive module operations are performed in the mobile application.

## Tech Stack

- **Framework:** Next.js (App Router)
- **UI Library:** React
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Quality & Formatting:** ESLint + Prettier

## Getting Started

1. Copy `.env.example` to `.env.local` if you need custom environment values:

   ```bash
   cp .env.example .env.local
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Create an optimized production build
- `npm run start` — Serve the production build locally
- `npm run lint` — Run ESLint across the project
- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)
- `npm run format` — Format files with Prettier
- `npm run format:check` — Verify Prettier formatting

## Project Structure

```text
├── public/               # Static assets (images, icons, fonts)
└── src/
    ├── app/              # Next.js App Router pages, layout, global styles
    ├── components/
    │   ├── common/       # Reusable UI primitives (Button, Container, SectionHeading)
    │   ├── layout/       # Global layout components (Header, Footer)
    │   └── ui/           # Shared interactive UI components
    ├── data/             # Static content & navigation definitions
    ├── hooks/            # Custom React hooks
    ├── lib/              # Shared utilities and constants
    ├── sections/         # Landing page section components
    ├── styles/           # Additional style partials
    └── types/            # Shared TypeScript interfaces and types
```
