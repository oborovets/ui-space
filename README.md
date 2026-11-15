# org-ui workspace

pnpm monorepo for `@org/ui`, a React 19 component library built on shadcn/ui (Radix, Tailwind v4, cva).

## Layout

```
.
├── .changeset/           Changesets config and pending changesets
├── .github/              CI and release workflows
├── SPEC.md               library rules (read before contributing)
├── eslint.config.js      flat ESLint config
├── tsconfig.base.json    shared compiler options
└── packages/
    ├── ui/               @org/ui, the published package
    └── ui-rhf/           @org/ui-rhf, react-hook-form bindings
```

## Scripts

| Script                         | Purpose                                                    |
| ------------------------------ | ---------------------------------------------------------- |
| `pnpm build`                   | Build all packages                                         |
| `pnpm typecheck`               | Type-check every package and Storybook config              |
| `pnpm lint` / `lint:fix`       | ESLint (0 warnings allowed)                                |
| `pnpm format` / `format:check` | Prettier                                                   |
| `pnpm storybook`               | Storybook playground on http://localhost:6006              |
| `pnpm storybook:rhf`           | `@org/ui-rhf` Storybook on http://localhost:6007           |
| `pnpm build-storybook`         | Build both Storybooks                                      |
| `pnpm check:stories`           | a11y/render smoke check of every story (headless Chromium) |
| `pnpm check:package`           | publint + are-the-types-wrong on all packages              |
| `pnpm changeset`               | Add a changeset for your PR                                |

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

## Releases

Every PR that changes a published package adds a changeset (`pnpm changeset`). Merging to `main`
opens a "chore(release): version packages" PR; merging it bumps versions and changelogs.
`@org/ui` and `@org/ui-rhf` always share a version. Publishing is manual for now.
See SPEC section 11.

## Docs

- [SPEC.md](./SPEC.md): library rules and conventions
- [packages/ui/README.md](./packages/ui/README.md): installation and usage
- [packages/ui-rhf/README.md](./packages/ui-rhf/README.md): react-hook-form bindings
