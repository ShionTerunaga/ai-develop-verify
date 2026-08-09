# Architecture

## Dependency direction

Use this direction unless an existing boundary requires otherwise:

```text
app -> features -> services/shared
app -> components/lib/ui/shared
features -> components/lib/ui/services/shared
components -> lib/ui/shared
lib/ui -> shared
```

Keep `shared/`, `services/`, and `lib/ui/` independent of a specific feature.
Avoid importing from `app/` outside the route tree.

## Placement decisions

| Change | Location |
| --- | --- |
| Route, metadata, layout, loading/error UI | `app/src/app/` |
| UI used by only one route | route-local `_components/` |
| Domain model, use case, or feature UI | `app/src/features/<feature>/` |
| Reusable domain-aware component | `app/src/components/` |
| Domain-free UI primitive | `app/src/lib/ui/` |
| Generic fetch/infrastructure code | `app/src/services/` |
| Cross-cutting config, errors, types, theme, text | `app/src/shared/` |
| Unit/component tests | `app/src/__test__/` |
| Reusable component examples | `app/src/stories/` |

## Feature shape

Use only the directories needed by the feature:

```text
features/<feature>/
├── components/  # feature presentation
├── model/       # API schemas, response types, view models
├── service/     # fetch and response-to-view transformations
└── index.ts     # intentionally public feature exports
```

Define external API shapes with a strict Valibot schema. Infer the response type
from that schema, then transform transport naming and nullable values into a view
model before rendering.

## UI shape

Keep a component and its styles together:

```text
component-name/
├── component-name.tsx
└── component-name.css.ts
```

Expose broadly reused modules through the nearest `index.ts`. Import internal
feature details directly only when they are intentionally not public.
