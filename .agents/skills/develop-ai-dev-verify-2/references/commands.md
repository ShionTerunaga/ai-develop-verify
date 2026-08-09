# Commands

Run commands from the repository root unless noted otherwise.

| Command | Purpose |
| --- | --- |
| `pnpm install:app` | Install dependencies declared by `app/package.json` |
| `pnpm dev` | Start the Next.js development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Start the production server after a build |
| `pnpm lint` | Run Oxlint |
| `pnpm lint:fix` | Apply safe Oxlint fixes |
| `pnpm format` | Format files with Oxfmt |
| `pnpm format:check` | Check formatting without modifying files |
| `pnpm typecheck` | Run TypeScript without emitting files |
| `pnpm test` | Run all Vitest tests once |
| `pnpm test:watch` | Run Vitest in watch mode |
| `pnpm test:coverage` | Run tests with V8 coverage |
| `pnpm storybook` | Start Storybook on port 6006 |
| `pnpm build:storybook` | Build static Storybook output |
| `pnpm check` | Run format check, lint, typecheck, and tests |
| `pnpm check:fix` | Format and lint-fix, then run the complete check |

During iteration, run a focused test from `app/`:

```bash
pnpm --dir app test -- src/__test__/features/harry-potter/get-character.test.ts
```

Run the full `pnpm check` before completing a code change. Run `pnpm build` as
well when changing routing, server/client boundaries, Next.js configuration, or
build-sensitive behavior.
