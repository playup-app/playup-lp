# Features — Current and Backlog

This document describes the features currently available in the PlayUp project and what’s planned for upcoming iterations.

## Delivered today (MVP)

- Landing Page (Home) with the "PlayUp" brand.
- Store buttons (Google Play, App Store, Galaxy Store) — ready-to-use, responsive components.
- Google sign-in via OAuth 2.0 (Auth.js/NextAuth) wired to the Google button on the Home screen.
- Auto-navigation to the Found Club page after login; Found Club form to submit club name and players (name + phone) to POST /api/clubs.
- Club logo selection (optional) using Untitled UI Select component; chosen logo is sent to the API and echoed back.
- Custom 404 page (not-found) styled like Untitled UI documentation with primary/secondary actions.
- Social button group (Facebook, Apple) — visual demo of other login options.
- Light/dark theming with next-themes and `light-mode`/`dark-mode` classes.
- Architecture based on Next.js 15 App Router.
- Untitled UI React component library (accessible by default with React Aria).
- Tailwind CSS v4 with utilities and plugins (typography, animate, react-aria-components).

## In progress / Next

- Create a /docs route to display/summarize this documentation in the app (optional).
- Marketing navigation structure (header, footer) pointing to internal docs.
- Product content for the landing (benefits, features, social proof, FAQ).

## Backlog (Vision)

- Real authentication with social providers (Google/Apple/Facebook) and email.
- Onboarding to create clubs (wizard, validations, empty states).
- Dashboard for club management (members, events, payments, content).
- Integrations with payment gateways and notifications.
- Internationalization (i18n) and multi-currency support.
- Mobile apps published in the stores.

## Out of scope (for now)

- End-to-end tests and CI/CD (can be added when the app gains real flows).
- Advanced SEO (beyond the basics provided by Next metadata).
