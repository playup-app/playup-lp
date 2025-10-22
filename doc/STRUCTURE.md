# Folder Structure and Conventions

This is the current folder structure of the project and guidelines to evolve the code consistently.

## Directory tree (summary)

```
/ (root)
├─ README.md
├─ next.config.mjs
├─ package.json
├─ postcss.config.mjs
├─ tsconfig.json
├─ public/
└─ src/
   ├─ app/
   │  ├─ layout.tsx           # Root layout (App Router)
   │  └─ page.tsx             # Home (exports HomeScreen)
   │  └─ home-screen.tsx      # Home implementation
   ├─ components/
   │  ├─ foundations/         # Logos/icons/base visuals
   │  ├─ base/                # Primitives (buttons, inputs, etc.)
   │  ├─ application/         # Composed (date-picker, pagination...)
   │  ├─ marketing/           # Marketing navigation/blocks
   │  └─ shared-assets/       # Illustrations and SVGs
   ├─ hooks/
   │  └─ use-clipboard.ts
   ├─ providers/
   │  ├─ router-provider.tsx
   │  └─ theme.tsx
   ├─ styles/
   │  ├─ globals.css
   │  ├─ theme.css
   │  └─ typography.css
   └─ utils/
      ├─ cx.ts
      └─ is-react-component.ts

/doc/
├─ index.md
├─ feature.md
├─ ARCHITECTURE.md
└─ STRUCTURE.md
```

Note: The tree above summarizes key directories and files; others may exist.

## Conventions

- Import alias `@/` points to `src/` (see `tsconfig.json`). Use it for internal imports.
- Components
  - foundations → base → application → marketing.
  - Avoid unnecessary cross-coupling (e.g., `marketing` importing directly from `application` without need).
  - Prefer accessible components (React Aria) and utility-first Tailwind styling.
- Styles
  - Use Tailwind utility classes.
  - Tokens/themes in `styles/theme.css` and typography in `styles/typography.css`.
- Theming
  - Use `light-mode`/`dark-mode` classes provided by next-themes.
- Providers
  - Register global providers only in `src/app/layout.tsx`.
- Routes
  - Use App Router (a `page.tsx` file in route directories). `/docs` route is optional.
- Naming and organization
  - Use descriptive English names in code (components/props). Documentation is written in English in this repository.

## Where to create new modules

- Atomic components (buttons, inputs): `src/components/base`.
- Composed components (forms, pickers): `src/components/application`.
- Marketing content and blocks: `src/components/marketing`.
- Reusable hooks: `src/hooks`.
- Global providers and contexts: `src/providers`.
- Pure utilities (helpers): `src/utils`.
- Global styles and tokens: `src/styles`.

## Best practices

- Strict typing with TypeScript.
- Accessibility: roles, labels, and keyboard navigation (React Aria helps).
- Responsiveness: use Tailwind responsive utilities.
- Avoid tightly coupled CSS; prefer utilities and small local styles when necessary.
