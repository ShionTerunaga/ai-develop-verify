---
name: develop-ai-dev-verify-2
description: Implement, refactor, review, or test TypeScript, React, Next.js App Router, Vanilla Extract, Valibot, and Vitest code in the ai-dev-verify-2 repository. Use for any change under app/, including pages, server actions, components, features, services, shared modules, stories, tests, configuration, and project scripts, so repository-specific architecture and validation rules are followed.
---

# Develop AI Dev Verify 2

Follow the repository's established architecture instead of introducing a parallel
pattern.

## Workflow

1. Read the repository-root `AGENTS.md` and identify the target layer before
   editing.
2. Read [references/architecture.md](references/architecture.md) when adding or
   moving files.
3. Read [references/conventions.md](references/conventions.md) before changing
   TypeScript, React, data fetching, styling, stories, or tests.
4. Search for the nearest existing implementation and preserve its public API,
   error model, naming, and import direction where practical.
5. Keep Server Components as the default. Add a Client Component only at the
   smallest interactive boundary.
6. Validate external data with Valibot and represent expected failure or missing
   data with the existing `Result` and `Option` utilities.
7. Add or update tests for changed behavior and stories for reusable visual UI.
8. Run the smallest relevant check during iteration, then run `pnpm check` from
   the repository root before finishing. See
   [references/commands.md](references/commands.md).

## Guardrails

- Do not read `.env` or other environment-variable files.
- Do not move feature-specific logic into `app/`, `lib/ui/`, or generic
  `services/`.
- Do not add `"use client"` to a page or layout merely because one descendant is
  interactive; isolate that descendant instead.
- Do not trust `response.json()` directly. Parse it through a Valibot schema.
- Prefer `interface` for object contracts and component props. Use `type` for
  unions, mapped/conditional types, and schema-inferred types.
- Prefer existing `@/lib/ui`, `@/services`, `@/shared`, and feature barrel exports
  before adding duplicates.
- Keep component styles in a colocated `*.css.ts` Vanilla Extract module.

## Project Scripts

Instead of manually building validation commands each time, use the scripts located in the `scripts/` directory at the root of your repository.

### Regular Validation

Run this after making changes to TypeScript, React, CSS, services, or tests.

```bash
pnpm check
```

This runs the code style audit, formatting, linting, TypeScript type checking, and Vitest in that order. It stops as soon as an error occurs.

### Automatic Fixes for Format and Lint Errors

Run this command when you want to automatically fix format or lint errors.

```bash
pnpm check:fix
```

Be sure to review the change log after running this command. Type errors and test failures are not automatically fixed.

### Validation Including Production Build

Run this command after making changes such as the following:

- Adding or modifying routes or layouts
- Changing the boundary between Server Components and Client Components
- Adding or modifying Server Actions
- Modifying `next.config.ts`
- Changing imports or settings that affect the build

```bash
pnpm check:build
```

This runs the Next.js production build after the standard validation.

### Project Convention Audit

Run this when adding or moving files, changing data retrieval logic, or simply verifying conventions without `node_modules` present.

```bash
pnpm audit:project
```

A Python script checks the following items:

- Whether file and directory names are in kebab-case
- Whether an `index.ts` file exists for each feature
- Whether `process.env` is referenced outside of `shared/config`
- Whether `fetch()` is used directly outside of the shared fetcher
- Whether `“use client”` is at the top of the file
- Whether imported Vanilla Extract files exist

### Running a Specific Test

Use this when you are modifying or verifying a single test.

```bash
node .agents/skills/develop-ai-dev-verify-2/scripts/check-project.mjs \
    --test src/__test__/features/harry-potter/get-character.test.ts
```

Change the test file path as needed.

### Checking Coverage

Run this to check test coverage.

```bash
node .agents/skills/develop-ai-dev-verify-2/scripts/check-project.mjs --coverage
```

### Checking Options

Runs without performing the audit; displays only the available options.

```bash
node .agents/skills/develop-ai-dev-verify-2/check-project.mjs --help
```

Use `--skip-audit` only if the code style audit has already succeeded within the same workflow.
`

Translated with DeepL.com (free version)
