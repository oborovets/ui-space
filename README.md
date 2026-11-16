# org-ui workspace

pnpm + Turborepo monorepo for `@org/ui`, a React 19 component library built on shadcn/ui (Radix, Tailwind v4, cva), and the Next.js apps that consume it.

## Layout

```
.
├── .changeset/           Changesets config and pending changesets
├── .github/              CI and release workflows
├── SPEC.md               library rules (read before contributing)
├── eslint.config.js      flat ESLint config
├── tsconfig.base.json    shared compiler options
├── turbo.json            Turborepo task graph
├── apps/
│   └── portfolio/        private Next.js app consuming @org/ui
└── packages/
    ├── ui/               @org/ui, the published package
    └── ui-rhf/           @org/ui-rhf, react-hook-form bindings
```

## Scripts

| Script                         | Purpose                                                  |
| ------------------------------ | -------------------------------------------------------- |
| `pnpm dev`                     | Turbo: dev servers (libraries in watch mode, apps)       |
| `pnpm build`                   | Turbo: build all packages and apps                       |
| `pnpm typecheck`               | Turbo: type-check every package and app                  |
| `pnpm lint` / `lint:fix`       | Turbo: ESLint per package + root (0 warnings allowed)    |
| `pnpm format` / `format:check` | Prettier                                                 |
| `pnpm storybook`               | Storybook playground on http://localhost:6006            |
| `pnpm storybook:rhf`           | `@org/ui-rhf` Storybook on http://localhost:6007         |
| `pnpm build-storybook`         | Build both Storybooks                                    |
| `pnpm check:stories`           | Turbo: a11y/render smoke check of every story (Chromium) |
| `pnpm check:package`           | Turbo: publint + are-the-types-wrong on the libraries    |
| `pnpm changeset`               | Add a changeset for your PR                              |

Scripts marked Turbo run through `turbo run` (cached, dependency-ordered). The rest use pnpm directly.

Requires Node 24 (`nvm use`) and pnpm (see `packageManager`). A project-local `.npmrc` pins the public npm registry.

**Playwright browser:** before the first `pnpm check:stories`, run
`pnpm --filter @org/ui exec playwright install chromium` (downloads Chromium, ~150 MB, to the Playwright cache).

> **Private registry in `~/.npmrc`?** pnpm resolves the `packageManager` field with your
> user-level npm config before it reads the project `.npmrc`. If your global config points
> at a private registry with an expired token (e.g. AWS CodeArtifact → `E401`), either
> refresh the token or run pnpm with the user config disabled:
>
> ```bash
> NPM_CONFIG_USERCONFIG=/dev/null pnpm install
> ```

## Why Turborepo

- Apps depend on the built libraries, so builds must run in dependency order (ui, ui-rhf, apps).
- Task results are cached, so unchanged packages are not rebuilt or re-linted.
- CI runs only what a PR affects (`--affected`).

## Apps

- Apps live in `apps/*`, are `private` and are never released. They consume the built `dist` of `@org/ui` and `@org/ui-rhf`, which are not published for apps.
- New app: copy `apps/portfolio` and rename it.
- `pnpm dev` runs libraries in watch mode. `styles.css` is not copied by the watcher, so after changing it run `pnpm --filter @org/ui build`.
- Deploy each app as a separate Vercel project ([docs](https://vercel.com/docs/monorepos/turborepo)):
  - Root Directory `apps/<name>`, Framework Preset Next.js.
  - Build Command `turbo run build` (scoped to the app and its dependencies automatically).
  - Install Command: default (pnpm, from the root lockfile and `packageManager`).
  - Ignored Build Step: `npx turbo-ignore --fallback=HEAD^1`.
  - Node version comes from `engines`.

## Releases

Every PR that changes a published package adds a changeset (apps need none) (`pnpm changeset`). Merging to `main`
opens a "chore(release): version packages" PR; merging it bumps versions and changelogs.
`@org/ui` and `@org/ui-rhf` always share a version. Publishing is manual for now.
See SPEC section 11.

## Docs

- [SPEC.md](./SPEC.md): library rules and conventions
- [packages/ui/README.md](./packages/ui/README.md): installation and usage
- [packages/ui-rhf/README.md](./packages/ui-rhf/README.md): react-hook-form bindings
