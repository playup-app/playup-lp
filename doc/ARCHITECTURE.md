# Architecture

This document describes the main architectural decisions of the PlayUp project, based on the "Untitled UI starter kit for Next.js".

## Stack

- Next.js 15 (App Router)
- React 19.1
- TypeScript 5.9
- Tailwind CSS v4.1 + PostCSS
- React Aria / React Aria Components (accessibility)
- next-themes (light/dark theming via classes)
- Others: motion, tailwind-merge, tailwindcss-animate, tailwindcss-react-aria-components

## App Router and App Shell

- Root in `src/app/layout.tsx` defines:
  - Default metadata (title/description) and viewport (themeColor, colorScheme).
  - Global providers: `RouteProvider` (routing) and `Theme` (theming).
  - Global style import `src/styles/globals.css`.
- Home page in `src/app/page.tsx` exports `HomeScreen`.

## Global providers

- `src/providers/router-provider.tsx` integrates `react-aria-components.RouterProvider` with Next’s router (`useRouter().push`).
- `src/providers/theme.tsx` configures the `ThemeProvider` (next-themes) with `light-mode` and `dark-mode` classes.

## Styling and Theming

- Tailwind v4 is imported in `src/styles/globals.css` together with:
  - `@plugin` typography, react-aria-components, and animate.
  - Custom variants (`@custom-variant`) such as `dark`, `label`, `focus-input-within`.
  - Utilities like `scrollbar-hide` and `transition-inherit-all`.
- `src/styles/theme.css` and `src/styles/typography.css` complement tokens and typography.
- Class-based theming applied on the `html` via next-themes.

## Component layers

- `src/components/foundations`: logos, icons, and base assets.
- `src/components/base`: reusable primitives (buttons, inputs, etc.).
- `src/components/application`: composed components (e.g., date-picker, pagination, file-upload, etc.).
- `src/components/marketing`: marketing navigation/blocks.
- `src/components/shared-assets`: SVG illustrations and related assets.

This organization promotes reuse and separation of concerns, making maintenance and expansion easier.

## Accessibility

- Using React Aria/React Aria Components standardizes focus patterns, ARIA attributes, and accessible behavior by default.

## Utilities

- `src/utils/cx.ts`: wrapper for `tailwind-merge` and `sortCx` helper for tooling.
- `src/utils/is-react-component.ts`: type guard helpers (when applicable).

## Routing and Navigation

- Navigation guided by the App Router (Next’s file-based routing).
- Integration of Next Router with React Aria via `RouteProvider`.
- Marketing links may point to `/docs` (route still optional).

## Performance and DX

- Next 15 with Turbopack support in development.
- `experimental.optimizePackageImports` enabled for `@untitledui/icons`.

## Future points

- Internationalization (i18n) via `next-intl` or `@lingui`.
- Data state (if needed) with React Query/Server Actions/Server Components.
- Monitoring and logging.
