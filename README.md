# org-ui workspace

pnpm monorepo for `@org/ui`, a React 19 component library built on shadcn/ui (Radix, Tailwind v4, cva).

## Layout

```
.
├── SPEC.md               library rules (read before contributing)
├── eslint.config.js      flat ESLint config
├── tsconfig.base.json    shared compiler options
└── packages/
    └── ui/               @org/ui, the published package
```

## Scripts

| Script                         | Purpose                                       |
| ------------------------------ | --------------------------------------------- |
| `pnpm build`                   | Build all packages                            |
| `pnpm typecheck`               | Type-check every package and Storybook config |
| `pnpm lint` / `lint:fix`       | ESLint (0 warnings allowed)                   |
| `pnpm format` / `format:check` | Prettier                                      |
| `pnpm storybook`               | Storybook playground on http://localhost:6006 |
| `pnpm check:package`           | publint + are-the-types-wrong on `@org/ui`    |

Requires Node >= 20.19 and pnpm (see `packageManager`). A project-local `.npmrc` pins the public npm registry.

## Docs

- [SPEC.md](./SPEC.md): library rules and conventions
- [packages/ui/README.md](./packages/ui/README.md): installation and usage
