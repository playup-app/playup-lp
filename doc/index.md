# PlayUp — Goal and Vision

Welcome to the PlayUp repository. This project is based on the "Untitled UI starter kit for Next.js" and serves as the foundation to build PlayUp — an application to found and manage clubs.

This document presents the project overview, goals, current scope, and how to contribute.

## Goal

Build a modern web application to:
- Enable anyone to found a club.
- Promote the mobile app on the stores (Google Play, App Store, and Galaxy Store).
- Rapidly evolve the UI using a robust and accessible component library (Untitled UI React + React Aria).

## Current scope

The project currently ships a simple Landing Page (Home) with:
- Base visual identity and typography.
- Store buttons (Google Play, App Store, Galaxy Store).
- A demo group of social buttons (Google, Facebook, Apple).
- Light/dark theming via classes using next-themes.
- Next.js App Router architecture, with global theme and routing providers.
- Modern stack: Next.js 15, React 19, Tailwind CSS v4, TypeScript 5.9, React Aria.

More technical details in doc/ARCHITECTURE.md and doc/STRUCTURE.md.

## Vision (future)

- Complete authentication flows and club onboarding.
- Authenticated area for managing members, events, payments, and communication.
- Mobile apps published in the stores using the same design foundations.

## How to run

1. Install dependencies: `npm i` (or yarn/pnpm/bun)
2. Start dev server: `npm run dev`
3. Open http://localhost:3000

## Related documentation

- doc/feature.md — Current features and backlog
- doc/ARCHITECTURE.md — Application architecture
- doc/STRUCTURE.md — Folder structure and conventions

## License

The Untitled UI React component base is open-source under the MIT license. See README.md for links and additional information about the Untitled UI library license.
