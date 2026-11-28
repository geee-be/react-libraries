# AGENTS.md

Guidance for AI coding agents working in this repository. Humans are welcome to read it too.
`CLAUDE.md` is a symlink to this file.

## Project overview

`@geee-be/react-libraries` is a pnpm monorepo of React libraries. Packages live in `packages/@geee-be/*`.

| Package | Path | What it is | Build |
|---|---|---|---|
| `@geee-be/react-twui` | `packages/@geee-be/react-twui` | UI components: Tailwind CSS v4, Radix UI primitives, CVA variants, compound component API | `tsup` (unbundled ESM) + `tsc` (declarations) |
| `@geee-be/react-utils` | `packages/@geee-be/react-utils` | React hooks and helpers (SSR-safe) | `tsc` |

`react-twui` depends on `react-utils` via `workspace:*`. Both are ESM-only (`"type": "module"`), and each is versioned and published independently.

## Tooling

- **Package manager:** pnpm (version pinned in root `packageManager`). Never use npm or yarn to install, and never commit a `package-lock.json` or `yarn.lock`.
- **Node:** 24 in CI.
- **TypeScript:** strict mode, with `noUncheckedIndexedAccess` in `react-twui`.
- **Lint and format:** Biome (`biome.jsonc`). Single quotes, 2-space indent, automatic import organisation.
- **Versioning:** Changesets.
- **Docs and visual testing:** Storybook (stories are co-located with components).
- **Tests:** there is no automated test suite. Verification is type-check, lint, build and Storybook.

## Commands

Run from the repo root unless noted.

```sh
pnpm install              # install everything
pnpm build                # build all packages
pnpm lint                 # biome ci + tsc --noEmit + ts-unused-exports, per package
pnpm lint:biome:fix       # auto-fix formatting, import order and lint
pnpm start:dev            # watch mode for all packages
pnpm changes              # create a changeset (interactive)
```

Per package (`cd packages/@geee-be/<pkg>`): `pnpm build`, `pnpm lint`, `pnpm lint:types`, `pnpm storybook`.

### Definition of done

Before saying a change is finished:

1. `pnpm lint` passes (this is what CI runs, along with `pnpm build`).
2. `pnpm build` passes for each package you touched.
3. A changeset exists if you changed anything published (see [Changesets](#changesets)).
4. For visual components: the story renders and covers the variants you changed.

Do not claim something works without running these. If you couldn't run one, say so.

## Repository layout

```
.changeset/                     changesets (one markdown file per change)
.github/workflows/release.yml   CI: build, lint, then changesets release PR / npm publish
.prompts/                       reusable prompts (compound component conversion, docs)
.copilot-instructions.md        older Copilot guidance; partly stale (see Docs below)
packages/@geee-be/react-twui/
  src/index.ts                  public entry: re-exports components and helpers
  src/components/<Name>/        <Name>.tsx, <Name>.stories.tsx, index.ts, variants.ts
  src/helpers/                  cn(), style helpers, field-error
  css/                          theme, reset, twui.css and other CSS shipped to consumers
packages/@geee-be/react-utils/
  src/hooks/  src/helpers/  src/index.ts
```

## Critical rule: explicit `.js` extensions on relative imports

Both packages are ESM. `tsup` (`bundle: false`) and `tsc` do not rewrite import specifiers, so whatever is written in `src/` is published verbatim in `dist/**/*.js` and `dist/**/*.d.ts`. Extensionless relative specifiers break Node ESM, and under `moduleResolution: node16`/`nodenext` they make exported types silently resolve to `any` (issue #149).

- Every relative import, re-export and dynamic import in `src/` ends in `.js`, even though the source file is `.ts` or `.tsx`:
  - `import { cn } from '../../helpers/utils.js'`
  - `export * from './CardContent.js'`
- Directory imports name the index file: `./components/index.js`, never `./components`.
- Non-JS assets keep their real extension (`.css`, `.json`, `.svg`).
- Bare package specifiers (`react`, `@geee-be/core`) are unaffected.
- This includes `import type` and `export type ... from`.
- Biome's `useImportExtensions` is turned off in `biome.jsonc`, so lint will **not** catch a mistake. You must check.

Check after changing imports (must print nothing):

```sh
cd packages/@geee-be/react-twui && pnpm build
grep -rEn "from '\.{1,2}(/[^']*)?'" dist/esm --include=*.js --include=*.d.ts | grep -v "\.js'" | grep -v "\.css'"
```

**Known gap:** `@geee-be/react-utils` still has extensionless relative imports (for example `src/helpers/client-only.tsx`). Fix them when you touch that package. Once it is clean, `tsconfig-esm.json` in `react-twui` can move to `module`/`moduleResolution: NodeNext` so the compiler enforces the rule.

## Component conventions (`react-twui`)

### File structure

Each component directory contains:

- `<Name>.tsx`: the implementation and the individual named exports (`Dialog`, `DialogContent`, `DialogTitle`, ...)
- `variants.ts`: CVA variants, when the component has any
- `<Name>.stories.tsx`: Storybook stories covering the variants
- `index.ts`: the public surface, including the compound wiring

New components must also be exported from `src/components/index.ts`.

### Compound components

Complex components expose **both** APIs, and both must keep working. Never remove the flat exports; that is a breaking change.

```tsx
// compound
<Dialog><Dialog.Trigger asChild>…</Dialog.Trigger><Dialog.Content>…</Dialog.Content></Dialog>
// flat (backward compatible)
<Dialog><DialogTrigger asChild>…</DialogTrigger><DialogContent>…</DialogContent></Dialog>
```

Pattern in `index.ts`: define a `XCompound` type, build the value with `Object.assign(XComponent, { Root, Content, ... })`, and export both the compound `X` and the flat `XContent`, `XFooter`, and so on. `Card/index.ts` and `Dialog/index.ts` are the reference examples. Compound components exist for Dialog, Sheet, Drawer, DropdownMenu, Card, Avatar, Breadcrumb, Carousel, ScrollArea, Sidebar, Pagination, Popover, Tooltip, Collapsible, Command, InputOtp and Label. See `.prompts/compound-component-conversion.md` for the conversion recipe.

### React Server Components

The library is consumed from Next.js and other RSC frameworks.

- Components that use hooks, state, effects or Radix client primitives carry `'use client'` at the top of **both** the implementation file and the `index.ts` that wires up the compound.
- Purely presentational components (for example `Card`) must stay server-safe: no `'use client'`, no hooks, no context. Compound members (`Card.Header` and so on) must work in a server component. A previous regression broke exactly this, so don't add client-only code to them.
- When adding a hook or context to a component, add `'use client'` in the same change.

### Styling

- Tailwind CSS v4 utility classes with semantic colour tokens: `primary`, `secondary`, `info`, `warning`, `error`, `danger`, plus `*-fg` contrast colours, `background`, `foreground`, `input`, `input-fg`, `input-border`, `muted-fg`.
- Never hard-code colours. Use tokens driven by CSS custom properties so theming and dark mode work.
- Variants use `cva` (`import { cva, type VariantProps } from 'cva'`), kept in `variants.ts`.
- Merge class names with `cn()` from `src/helpers/utils.ts`.
- Theme and base CSS live in `packages/@geee-be/react-twui/css/`. Changes there ship to consumers, so treat them as public API.

### Implementation

- Start from a Radix primitive wherever one exists, for accessibility.
- Use React 19 ref-as-prop (`ref?: React.Ref<HTMLDivElement>` in the props type), not `forwardRef`. Set `displayName` where the neighbouring components do, and spread remaining props onto the root element.
- Export the props type for every public component.
- Components must be tree-shakeable. `"sideEffects": false` is set, so don't add module-level side effects.
- Write a Storybook story for every visual component and include each variant. Check keyboard and ARIA behaviour there.

## Hooks and utilities (`react-utils`)

- Must be SSR-safe: no `window`, `document` or `localStorage` access during render. Guard it or defer it to an effect, and handle hydration mismatches.
- Clean up subscriptions, timers and listeners in effects.
- Export types for all public APIs.
- Re-export from `src/index.ts`. `ts-unused-exports` reports anything not reachable from there (the entry file is excluded from the report).

## Code style

- Biome decides formatting. Run `pnpm lint:biome:fix` rather than hand-formatting, and don't add Prettier or ESLint config (the leftover `.eslintrc.json` is not used).
- Unused variables and function parameters are errors. Prefix intentionally unused ones with `_` only when the API requires them.
- No `any`. Prefer `unknown`, generics or proper types. Don't silence the compiler with `@ts-ignore` or `@ts-expect-error` without a comment explaining why.
- Prefer named exports. Avoid default exports (a few Tooltip files still have them; don't add more).
- Use `import type` for type-only imports.
- Keep files focused. Co-locate related files and split out types or variants once a file gets large.
- Don't edit `dist/`, `node_modules/` or generated `CHANGELOG.md` files by hand.

## Changesets

Every change to a published package needs a changeset, or it will not be released:

```sh
pnpm changes      # interactive; or write the file by hand
```

`.changeset/<short-name>.md`:

```md
---
'@geee-be/react-twui': patch
---

One sentence describing the user-visible change.
```

- `patch` for fixes, `minor` for new components, props or exports, `major` for breaking changes (including removing a flat export or a compound member).
- List every affected package. Each is versioned independently.
- Docs-only, story-only or tooling-only changes don't need one.
- Don't run `changeset version` or `changeset publish`. CI's release workflow does that on `master`.

## Git and PR workflow

- `master` is the main branch. Work on a feature branch and open a PR. Never push to `master` directly.
- Keep commits focused, with imperative summaries (for example "Restore compound Card components in React Server Components").
- Don't commit secrets, `.env` files or build output.
- Merging to `master` triggers CI. It builds, lints, then opens or updates the "Version Packages" PR, or publishes to npm.

## Docs

- `README.md` (root and per package) describes usage for npm consumers. Update it when you change public API.
- `packages/@geee-be/react-twui/TWUI.instructions.md` is the consumer-facing guide for using the library. Keep it in sync with component API changes.
- `.copilot-instructions.md` and `.copilot-workspace.md` are older tooling notes. Parts are stale (for example they mention dual ESM/CJS output and Tailwind alpha; the packages are ESM-only on Tailwind v4). If they conflict with this file, this file wins.

## Boundaries

- **Ask first:** adding a dependency, changing the build pipeline or `tsconfig` module settings, changing public exports or CSS tokens in a breaking way, editing the release workflow.
- **Never:** remove backward-compatible flat component exports, bypass `pnpm lint`, hand-edit the lockfile, or publish.
- Add external dependencies to the package that uses them, not the root. Use `workspace:*` for internal packages.
