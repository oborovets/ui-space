# org-ui workspace

pnpm monorepo for `@org/ui`, a React 19 component library built on shadcn/ui (Radix, Tailwind v4, cva).

## Layout

```
.
├── SPEC.md               library rules (read before contributing)
├── eslint.config.js      flat ESLint config
├── tsconfig.base.json    shared compiler options
└── packages/
    ├── ui/               @org/ui, the published package
    └── ui-rhf/           @org/ui-rhf, react-hook-form bindings
```

## Scripts

| Script                         | Purpose                                          |
| ------------------------------ | ------------------------------------------------ |
| `pnpm build`                   | Build all packages                               |
| `pnpm typecheck`               | Type-check every package and Storybook config    |
| `pnpm lint` / `lint:fix`       | ESLint (0 warnings allowed)                      |
| `pnpm format` / `format:check` | Prettier                                         |
| `pnpm storybook`               | Storybook playground on http://localhost:6006    |
| `pnpm storybook:rhf`           | `@org/ui-rhf` Storybook on http://localhost:6007 |
| `pnpm check:package`           | publint + are-the-types-wrong on all packages    |

Requires Node >= 20.19 and pnpm (see `packageManager`). A project-local `.npmrc` pins the public npm registry.

> **Private registry in `~/.npmrc`?** pnpm resolves the `packageManager` field with your
> user-level npm config before it reads the project `.npmrc`. If your global config points
> at a private registry with an expired token (e.g. AWS CodeArtifact → `E401`), either
> refresh the token or run pnpm with the user config disabled:
>
> ```bash
> NPM_CONFIG_USERCONFIG=/dev/null pnpm install
> ```

## Docs

- [SPEC.md](./SPEC.md): library rules and conventions
- [packages/ui/README.md](./packages/ui/README.md): installation and usage
- [packages/ui-rhf/README.md](./packages/ui-rhf/README.md): react-hook-form bindings
