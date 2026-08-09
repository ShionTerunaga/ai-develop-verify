# TypeScript And Next.js Conventions

## TypeScript

- Preserve `strict` typing and do not introduce `any` to bypass errors.
- Use `interface` for props, view models, error contracts, and other object
  shapes. Use `type` when the language feature requires composition such as a
  union, conditional type, `keyof`, or `v.InferOutput`.
- Use `import type` when an import is used only by the type system.
- Prefer `Array<T>` to match the existing collection model.
- Use the `@/*` alias for imports across source areas. Use relative imports for
  nearby files within the same module or feature.
- Keep filenames and directory names in kebab-case.

## React And App Router

- Render on the server by default. Fetch server data in Server Components or
  server-side feature services.
- Place `"use client"` only on modules that need state, effects, event handlers,
  or browser APIs. Keep data parsing and other pure work outside that boundary.
- Mark callable server actions with `"use server"` and return the established
  result model rather than throwing expected failures.
- Use App Router metadata exports for page title and description.
- Prefer framework components such as `next/link` and `next/image`.
- Reuse `Box`, `Heading`, `GridBox`, and other `@/lib/ui` primitives where their
  semantics fit.

## Data And Errors

- Define API schemas with Valibot, using `strictObject` when extra response keys
  should be rejected.
- Use `@/services/fetcher-get` for validated GET requests instead of duplicating
  fetch/status/schema handling.
- Use `Result<T, E>` for expected success/failure and `Option<T>` for missing
  values. Narrow them with `isOk`/`isErr` and `isSome`/`isNone`.
- Convert API response models into UI-facing view models in a pure service
  function. Keep transport field names out of components.
- Centralize environment access in `app/src/shared/config/config.ts`. Never read
  environment files.
- Pass Next.js cache intent explicitly (`"force-cache"` or `"no-store"`) when it
  is behaviorally relevant.

## Styling And UI

- Use Vanilla Extract for component styling and colocate `*.css.ts` with the
  component.
- Export a single style object by default when following existing modules.
- Prefer shared theme tokens and style variants before introducing repeated raw
  values.
- Preserve semantic HTML through polymorphic `as` props when using UI
  primitives.
- Add or update a Storybook story when changing a reusable component's visual
  states or public props.

## Tests

- Write Vitest tests under `app/src/__test__/`, mirroring the source area.
- Mock `fetch` with `vi.stubGlobal` and clear mocks in `beforeEach` for request
  services.
- Assert the `Result`/`Option` discriminator before reading the narrowed value.
- Cover success, schema failure, HTTP failure, missing configuration, and model
  transformation branches when relevant.
- Test observable behavior rather than implementation details.
