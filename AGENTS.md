# AGENTS.md

## 1. Purpose

This file defines the architectural, organizational, coding, componentization, and maintenance rules for this project.

These rules apply to all code created or modified in this repository unless a task explicitly states otherwise.

The main goals are:

- keep the codebase easy to understand;
- keep pages isolated from each other;
- keep related code physically close to its owner;
- use a simple and pragmatic MVVM architecture;
- avoid unnecessary architectural layers;
- favor readability over abstraction;
- make features easy to modify, move, or remove;
- promote code to global scope only when it is truly shared;
- avoid duplicated components and utilities;
- follow SOLID principles without overengineering;
- preserve the existing visual system and project conventions;
- keep the application maintainable as it grows.

The architecture exists to make development simpler.

It must never make simple tasks unnecessarily complex.

---

# 2. Core Architectural Principles

The project follows these fundamental principles.

## 2.1 Page isolation

A page is an isolated feature.

Everything that exists exclusively because of one page MUST stay inside that page directory.

Example:

```text
src/
└── app/
    └── (public)/
        └── home/
            ├── components/
            ├── hooks/
            ├── services/
            ├── types/
            ├── utils/
            ├── view/
            ├── viewmodels/
            └── page.tsx
```

If a component, hook, type, utility, service, constant, schema, or other file is used only by `home`, it belongs inside `home`.

Do not move page-specific code to global folders.

---

## 2.2 Colocation

Code must stay as close as possible to the code that owns it.

The preferred question is:

> Who owns this code?

Not:

> What technical category does this file belong to?

Ownership has priority over technical categorization.

For example, a type used only by the Banner component belongs to the Banner module:

```text
src/components/banners/types/
```

It does NOT belong in:

```text
src/types/
```

simply because it is a TypeScript type.

The same rule applies to:

- hooks;
- utilities;
- constants;
- schemas;
- services;
- formatters;
- helpers;
- component-specific state;
- component-specific types.

---

## 2.3 Promote to global only when truly shared

Something becomes global when it is used by independent domains or features.

Using something in multiple files does NOT automatically make it global.

Example:

```text
BannerCard
BannerCarousel
BannerContainer
```

may all use:

```text
BannerItem
```

This does not make `BannerItem` global.

It still belongs to:

```text
src/components/banners/types/
```

However, if unrelated domains such as:

```text
Home
Dashboard
Events
Banners
```

all need the same abstraction, it becomes a candidate for global scope.

---

# 3. Main Project Structure

The expected high-level structure is:

```text
src/
├── app/
│   ├── (public)/
│   ├── (private)/
│   ├── globals.css
│   └── layout.tsx
│
├── components/
│   ├── ui/
│   ├── banners/
│   ├── page-hero/
│   ├── site-header/
│   └── ...
│
├── hooks/
├── services/
├── types/
├── utils/
├── constants/
└── lib/
```

Not every global directory needs to exist.

Create directories only when there is real code that belongs there.

Do not create speculative or empty architectural folders.

---

# 4. `src/app` Rules

`src/app` represents the application's routes and route-specific features.

It must NOT become a general-purpose global code directory.

Do NOT create global directories such as:

```text
src/app/components/
src/app/services/
src/app/hooks/
src/app/types/
src/app/utils/
src/app/constants/
src/app/lib/
```

Global code belongs outside `app`.

Correct:

```text
src/components/
src/services/
src/hooks/
src/types/
src/utils/
src/constants/
src/lib/
```

---

# 5. Public and Private Routes

Routes must remain organized using Next.js route groups.

```text
src/app/
├── (public)/
└── (private)/
```

Public pages belong under:

```text
src/app/(public)/
```

Private/authenticated pages belong under:

```text
src/app/(private)/
```

The route groups exist for organization and layout boundaries.

They must not be used as general-purpose shared-code directories.

---

# 6. Page Structure

A page should contain everything exclusive to that page.

A complete page may look like:

```text
home/
├── components/
│   ├── HeroSection.tsx
│   ├── QuickLinks.tsx
│   └── WeeklyEvents.tsx
│
├── hooks/
│   └── useHomeFilters.ts
│
├── services/
│   └── home.service.ts
│
├── types/
│   └── home.types.ts
│
├── utils/
│   └── formatHomeEvent.ts
│
├── view/
│   └── HomeView.tsx
│
├── viewmodels/
│   └── home.viewmodel.ts
│
└── page.tsx
```

This is an example, not a mandatory template.

A page MUST NOT contain directories that have no real responsibility.

A simple page can be:

```text
home/
├── view/
│   └── HomeView.tsx
└── page.tsx
```

Do not create empty folders merely to make all pages look identical.

---

# 7. Pragmatic MVVM

The project follows a simplified and pragmatic MVVM architecture.

MVVM must help separate responsibilities.

It must NOT create unnecessary indirection.

The common flow is:

```text
Page
  ↓
View
  ↓
ViewModel
  ↓
Service
  ↓
External data / API / infrastructure
```

Not every feature needs every layer.

---

# 8. Page

`page.tsx` is the Next.js route entry point.

It should remain small.

Prefer:

```tsx
import { HomeView } from "./view/HomeView";

export default function HomePage() {
  return <HomeView />;
}
```

Avoid putting large amounts of:

- business logic;
- formatting;
- API orchestration;
- complex state;
- large JSX structures;

directly in `page.tsx`.

Its primary responsibility is exposing the route.

---

# 9. View

The View represents the page's visual composition.

Example:

```text
view/
└── HomeView.tsx
```

The View should:

- compose page-specific components;
- receive or consume data prepared for presentation;
- focus on UI structure;
- avoid infrastructure details;
- avoid large business rules.

A View can use a ViewModel when presentation logic justifies it.

---

# 10. ViewModel

ViewModels contain presentation-oriented logic.

They may handle:

- UI state;
- filters;
- derived presentation values;
- actions;
- transformations for the View;
- presentation-specific orchestration.

A ViewModel MUST have a real responsibility.

Do NOT create:

```text
viewmodels/home.viewmodel.ts
```

only to return values unchanged from a service.

Bad:

```ts
export async function getHomeViewModel() {
  return homeService.getHome();
}
```

when this file adds no meaningful responsibility.

In that case, remove the unnecessary layer.

---

# 11. Model in MVVM

The project follows MVVM conceptually, but a physical `model/` directory is NOT mandatory.

The Model responsibility may be represented through:

- types;
- domain data;
- service responses;
- schemas;
- local state models;
- domain objects.

Do NOT create a `model/` directory only because MVVM contains the letter "M".

Create it only when a real domain/model responsibility exists.

---

# 12. Services

Services contain data access or meaningful orchestration.

Typical responsibilities include:

- retrieving API data;
- sending API mutations;
- interacting with external services;
- coordinating data operations;
- handling feature-specific data logic.

Example:

```text
home/
└── services/
    └── home.service.ts
```

If the service is exclusive to the Home page, it stays inside Home.

If unrelated features start depending on the same service, evaluate moving it to:

```text
src/services/
```

---

# 13. API Layer

Do NOT automatically create both:

```text
api/
services/
```

for every feature.

Avoid flows such as:

```text
View
 ↓
ViewModel
 ↓
Service
 ↓
API
 ↓
API Client
```

when `Service` and `API` only forward the same arguments.

Prefer:

```text
View
 ↓
ViewModel
 ↓
Service
 ↓
Global API Client
```

An `api/` directory is allowed when it has a real independent responsibility.

Examples include:

- multiple endpoints requiring specific adapters;
- complex HTTP contracts;
- endpoint-specific serializers;
- external API isolation;
- meaningful transport-layer logic.

Do not introduce it automatically.

---

# 14. Global API Client

Generic HTTP infrastructure should be global.

Example:

```text
src/lib/api-client.ts
```

or another equivalent infrastructure location already adopted by the project.

Feature services may depend on this global client.

Feature-specific endpoint logic must remain with the feature unless it becomes truly shared.

---

# 15. Components

Components follow the same ownership and colocation rules as pages.

Global reusable components belong directly under:

```text
src/components/
```

Do NOT create:

```text
src/components/shared/
```

The `components` directory already represents reusable application components.

---

# 16. Component Domains

Related global components should be grouped by domain.

Example:

```text
src/
└── components/
    └── banners/
        ├── BannerContainer.tsx
        ├── BannerCard.tsx
        ├── BannerCarousel.tsx
        │
        ├── hooks/
        │   └── useBannerPagination.ts
        │
        ├── types/
        │   └── banner.types.ts
        │
        ├── utils/
        │   └── formatBannerLabel.ts
        │
        └── index.ts
```

Everything that exists specifically for the Banner domain stays inside the Banner domain.

Do not distribute it across:

```text
src/hooks/
src/types/
src/utils/
src/components/
```

unless those items are independently shared outside Banners.

---

# 17. Small Components

Do not create unnecessary directory structures for very small components.

If a component only needs:

```text
EventCard.tsx
```

and nothing else, do not create empty:

```text
hooks/
types/
utils/
services/
```

The module should grow only when real responsibilities appear.

Example:

```text
event-card/
├── EventCard.tsx
└── index.ts
```

Later, if needed:

```text
event-card/
├── EventCard.tsx
├── EventCardActions.tsx
├── hooks/
│   └── useEventCard.ts
├── types/
│   └── event-card.types.ts
└── index.ts
```

---

# 18. One Component per File

Application code follows the rule:

> One React component per file.

Do not place multiple React components in the same authored source file.

Avoid:

```tsx
function CardHeader() {}
function CardBody() {}
function CardActions() {}

export function EventCard() {}
```

Prefer:

```text
EventCard.tsx
EventCardHeader.tsx
EventCardBody.tsx
EventCardActions.tsx
```

This rule applies to application-owned components.

Generated or third-party files are exempt.

---

# 19. Component Size

Components must remain readable and focused.

As a general target, authored React component files should remain close to or below approximately 100 lines of implementation.

If a component becomes large, evaluate whether it contains multiple responsibilities.

Split based on responsibilities such as:

- header;
- actions;
- filters;
- item rendering;
- content blocks;
- dialog content;
- complex sections.

Do NOT split a component artificially only to satisfy a line count.

Readability and cohesion have priority.

A 110-line cohesive component may be better than six meaningless 20-line wrappers.

However, large components with multiple responsibilities MUST be decomposed.

---

# 20. Do Not Over-Componentize

Avoid unnecessary components such as:

```text
Hero/
├── Hero.tsx
├── HeroWrapper.tsx
├── HeroContentWrapper.tsx
├── HeroTitle.tsx
├── HeroSubtitle.tsx
├── HeroText.tsx
├── HeroButton.tsx
└── HeroButtonLabel.tsx
```

unless those elements actually contain meaningful responsibilities.

Componentization exists to improve:

- readability;
- isolation;
- reuse;
- maintenance;
- testing.

It must not create unnecessary navigation between files.

---

# 21. shadcn/ui

Components installed or generated by shadcn/ui MUST remain under:

```text
src/components/ui/
```

Examples:

```text
src/components/ui/button.tsx
src/components/ui/card.tsx
src/components/ui/dialog.tsx
src/components/ui/sidebar.tsx
```

Do NOT move shadcn primitives into page directories.

Do NOT move application-specific components into `components/ui`.

`components/ui` is infrastructure for UI primitives.

Application components belong directly under:

```text
src/components/
```

or inside their owning page.

---

# 22. Generated shadcn Files

Generated shadcn files may be large.

They are exempt from normal application component-size rules.

Do NOT refactor generated shadcn components solely because:

- the file contains many lines;
- the file contains several internal primitives;
- the implementation is different from application code conventions.

Modify generated primitives only when there is a concrete project requirement.

Avoid unnecessary divergence from the upstream shadcn implementation.

---

# 23. Page Components vs Global Components

A component used only by one page stays inside that page.

Example:

```text
src/app/(public)/home/components/HomeHero.tsx
```

If another independent page starts using the same component and the component represents the same abstraction, it should be promoted.

Example:

Before:

```text
home/components/EventCard.tsx
```

After it becomes shared:

```text
src/components/event-card/EventCard.tsx
```

Then update both pages to consume the global component.

---

# 24. Pages Must Not Import Other Pages' Internals

This is a strict architectural boundary.

A page MUST NOT import implementation details from another page.

Forbidden:

```ts
import { EventCard } from "@/app/(public)/events/components/EventCard";
```

inside Home.

If Home and Events need the same component, promote it to global scope.

Correct:

```ts
import { EventCard } from "@/components/event-card";
```

The same restriction applies to:

- hooks;
- types;
- services;
- utilities;
- constants;
- schemas;
- ViewModels.

---

# 25. Page Deletion Guarantee

Pages must be designed so that removing a page directory does not break the implementation of unrelated pages.

Deleting:

```text
src/app/(public)/home/
```

must not cause another page to fail because it imported internal Home code.

External route references may still require cleanup.

Examples:

- navigation links;
- redirects;
- permissions;
- route configuration;
- menu items.

These route references are acceptable external dependencies.

Code implementation dependencies between page internals are not.

---

# 26. Global Types

Use:

```text
src/types/
```

only for types that are genuinely shared across independent domains.

Page-specific type:

```text
src/app/(public)/events/types/event.types.ts
```

Banner-specific type:

```text
src/components/banners/types/banner.types.ts
```

Application-wide type:

```text
src/types/image-resource.types.ts
```

Do not move a type globally only because two files inside the same domain use it.

---

# 27. Global Hooks

Use:

```text
src/hooks/
```

only for hooks shared by independent features.

Example:

```text
src/hooks/useMediaQuery.ts
```

A Banner-specific hook belongs in:

```text
src/components/banners/hooks/
```

A Home-specific hook belongs in:

```text
src/app/(public)/home/hooks/
```

---

# 28. Global Utilities

Use:

```text
src/utils/
```

only for utilities shared across independent domains.

Example:

```text
src/utils/formatCurrency.ts
```

when currency formatting is used across multiple unrelated features.

A Banner formatter belongs in:

```text
src/components/banners/utils/
```

A Home formatter belongs in:

```text
src/app/(public)/home/utils/
```

---

# 29. Constants

Constants follow ownership rules.

Page-specific:

```text
home/constants/
```

Component-domain-specific:

```text
banners/constants/
```

Global:

```text
src/constants/
```

Do not centralize every string and value in a giant global constants file.

---

# 30. `lib`

`src/lib` is reserved for low-level application infrastructure and library configuration.

Examples may include:

- API clients;
- framework helpers;
- third-party integration configuration;
- generic class-name utilities;
- foundational infrastructure.

Do not use `lib` as a generic dumping ground.

Business or page-specific code does not belong there.

---

# 31. Barrel Files (`index.ts`)

Module-level `index.ts` files may expose a clean public API.

Example:

```text
components/banners/
├── BannerCard.tsx
├── BannerCarousel.tsx
├── BannerContainer.tsx
└── index.ts
```

```ts
export { BannerCard } from "./BannerCard";
export { BannerCarousel } from "./BannerCarousel";
export { BannerContainer } from "./BannerContainer";
```

Consumers can then use:

```ts
import { BannerCard, BannerCarousel } from "@/components/banners";
```

instead of knowing internal paths.

---

# 32. Barrel File Encapsulation

`index.ts` should export only the public API of the module.

Do NOT automatically export every internal file.

For example:

```text
banners/
├── BannerCard.tsx
├── BannerCardSkeleton.tsx
├── hooks/
│   └── useBannerInternalState.ts
├── utils/
│   └── calculateInternalOffset.ts
└── index.ts
```

If only `BannerCard` is intended for external use:

```ts
export { BannerCard } from "./BannerCard";
```

Do not expose private implementation details unnecessarily.

---

# 33. SOLID

Follow SOLID principles pragmatically.

The goal is maintainability, not architectural ceremony.

## Single Responsibility Principle

Each file, component, hook, service, or utility should have a clear primary responsibility.

## Open/Closed Principle

Prefer designs that can be extended without requiring constant modification of large centralized components.

## Liskov Substitution Principle

When abstractions or shared contracts exist, implementations must respect those contracts.

## Interface Segregation Principle

Do not create large interfaces containing properties unrelated to the consumer.

## Dependency Inversion Principle

UI code should not depend unnecessarily on infrastructure details.

Use these principles when they improve the code.

Do not create abstractions merely to demonstrate SOLID.

---

# 34. Avoid Overengineering

Do NOT introduce architectural layers without a concrete need.

Avoid unnecessary chains such as:

```text
Component
 ↓
ViewModel
 ↓
UseCase
 ↓
Facade
 ↓
Service
 ↓
Repository
 ↓
Adapter
 ↓
Mapper
 ↓
API
 ↓
HTTP Client
```

for simple operations.

Do not create structures such as:

```text
IHomeRepository
HomeRepositoryImpl
HomeRepositoryFactory
HomeService
HomeServiceFactory
HomeUseCase
HomeMapper
HomeDTO
HomeEntity
```

unless the problem genuinely requires those abstractions.

Prefer the smallest architecture that clearly separates real responsibilities.

---

# 35. Readability

Readability is a first-class architectural requirement.

Code must be easy to follow.

Prefer:

```ts
const events = await eventService.getEvents();
```

over unnecessary abstraction chains.

Use:

- descriptive variable names;
- descriptive function names;
- small focused functions;
- early returns when useful;
- straightforward control flow.

Avoid clever code that is difficult to understand.

---

# 36. Function Responsibility

Functions should perform one clear task whenever practical.

Avoid functions that:

- fetch data;
- format it;
- mutate state;
- open a modal;
- log analytics;
- and update unrelated values

all at once.

Extract meaningful responsibilities when it improves comprehension.

Do not extract trivial one-line functions without reason.

---

# 37. TypeScript

Prefer explicit and meaningful TypeScript types.

Avoid:

```ts
any;
```

unless required by an external API or library and there is no reasonable alternative.

Prefer:

```ts
unknown;
```

when the type genuinely is not known.

Validate or narrow unknown external data before using it.

---

# 38. Props

Component props should be focused.

Avoid passing giant objects when a component only needs a few fields.

Prefer interfaces/types that represent what the component actually consumes.

Do not create global prop types for page-specific components.

---

# 39. Naming

Names must describe responsibilities clearly.

Recommended conventions for new code:

React components:

```text
BannerCard.tsx
EventCard.tsx
HomeView.tsx
```

Hooks:

```text
useBannerPagination.ts
useEventFilters.ts
```

Types:

```text
banner.types.ts
event.types.ts
```

Services:

```text
home.service.ts
event.service.ts
```

Utilities:

```text
formatBannerLabel.ts
formatCurrency.ts
```

ViewModels:

```text
home.viewmodel.ts
events.viewmodel.ts
```

Do not perform unrelated file renames only to enforce naming style.

When modifying an existing module, remain consistent with that module unless the task includes standardizing it.

---

# 40. Imports

Prefer project aliases when available.

Example:

```ts
import { Button } from "@/components/ui/button";
```

Avoid deeply nested relative imports such as:

```ts
../../../../../../components/ui/button
```

Local imports inside the same feature/module may remain relative when they are clearer.

---

# 41. Dependency Direction

Dependencies should generally move from specific to generic.

Example:

```text
Page-specific code
       ↓
Global components/services/utilities
       ↓
Infrastructure/lib
```

Global code MUST NOT depend on a specific page implementation.

Forbidden:

```text
src/components/EventCard.tsx
        ↓ imports from
src/app/(public)/events/...
```

A global component cannot depend on page internals.

---

# 42. Server and Client Components

In Next.js, default to Server Components.

Add:

```tsx
"use client";
```

only when the component requires client-side behavior such as:

- React state;
- effects;
- browser APIs;
- event-driven client state;
- interactive client hooks;
- client-only library APIs.

Do not make entire pages Client Components because one small nested component is interactive.

Prefer isolating the interactive component.

---

# 43. Client Boundary

Keep client boundaries as small as practical.

Prefer:

```text
Server Page
└── Server View
    ├── static content
    └── ClientFilter
```

over:

```text
"use client";

EntirePage
```

when only the filter requires client state.

---

# 44. State

Keep state close to where it is used.

Do not introduce global state for local component behavior.

Examples of local state:

- modal visibility;
- selected tab;
- carousel page;
- local filter;
- input state.

Promote state only when independent areas genuinely need to share it.

---

# 45. Styling

Continue using the project's established styling system.

Prefer:

- Tailwind utilities;
- project design tokens;
- CSS variables;
- reusable UI primitives.

Avoid arbitrary hardcoded colors when an existing design token represents the desired value.

Prefer:

```text
bg-primary
text-primary
text-muted-foreground
border-border
```

over hardcoded values when possible.

---

# 46. Visual Consistency

Before introducing:

- a new color;
- a new radius;
- a new shadow;
- a new spacing convention;
- a new typography pattern;

check whether the project already has an equivalent token or component.

Do not create visual inconsistencies without a design requirement.

---

# 47. Existing Design System

Preserve existing global design primitives such as:

- CSS variables;
- typography tokens;
- Tailwind configuration;
- reusable utility classes;
- shadcn primitives;
- project-wide visual components.

Do not replace the visual system as part of unrelated architectural work.

---

# 48. Accessibility

UI components should preserve accessibility.

Interactive elements must use appropriate semantics.

Examples:

- buttons should normally use `<button>`;
- links should normally use `<a>` / Next `Link`;
- form fields require labels when appropriate;
- images require meaningful `alt` text;
- dialogs should preserve accessible dialog behavior;
- keyboard interaction must not be broken.

Prefer accessible shadcn primitives instead of recreating complex interactions manually.

---

# 49. Reuse Before Creation

Before creating a new:

- component;
- hook;
- utility;
- type;
- service;
- formatter;
- modal;
- card;
- layout primitive;

search the existing project.

Do not create near-duplicates when an existing implementation can be reused or generalized safely.

---

# 50. Promotion Before Duplication

If a page needs something that already exists inside another page, do NOT import it from that page.

Instead:

1. confirm both pages represent the same abstraction;
2. move the reusable implementation to the appropriate global location;
3. update the original page;
4. update the new consumer.

Example:

```text
Before:

events/components/EventCard.tsx
```

Needed by Home:

```text
After:

src/components/event-card/EventCard.tsx
```

Both Home and Events then use the global component.

---

# 51. Avoid Premature Generalization

Do not make a component global because it might theoretically be reused later.

Keep code local until a real reuse case exists.

Prefer:

```text
home/components/HomeAnnouncement.tsx
```

until another independent feature actually needs the same abstraction.

---

# 52. No `shared` Directory

Do NOT introduce generic directories named:

```text
shared/
common/
misc/
helpers/
stuff/
```

without a precise domain meaning.

Especially do not create:

```text
src/components/shared/
```

Global components already live in:

```text
src/components/
```

Use meaningful domain folders instead.

---

# 53. Avoid Dumping Grounds

The following directories must not become dumping grounds:

```text
src/utils/
src/lib/
src/types/
src/services/
src/hooks/
src/constants/
```

Before placing something there, verify that it is truly application-wide or shared by independent domains.

Otherwise colocate it with its owner.

---

# 54. Route-Specific Next.js Files

Next.js route files are allowed where required.

Examples:

```text
page.tsx
layout.tsx
loading.tsx
error.tsx
not-found.tsx
route.ts
```

Only create them when the route requires them.

Route-specific layouts remain part of route infrastructure and are allowed inside `(public)` or `(private)`.

---

# 55. Private Layouts

Private/authenticated navigation structures may live in private route infrastructure when they exclusively compose private routes.

However, reusable visual components used by unrelated routes should still follow the normal global component rules.

Do not mix reusable global application components into arbitrary route-group folders.

---

# 56. Comments

Comments should explain WHY something exists when the reason is not obvious.

Avoid comments that simply repeat code.

Bad:

```ts
// increment index
index++;
```

Useful:

```ts
// The API starts pagination at 1 while the UI uses a zero-based index.
const apiPage = page + 1;
```

---

# 57. Dead Code

Do not leave:

- commented-out implementations;
- unused imports;
- unused variables;
- obsolete components;
- old temporary logic;
- abandoned experimental code.

Remove obsolete code when replacing it, unless the task explicitly requires preserving it.

Version control already keeps history.

---

# 58. Debug Code

Do not leave temporary debugging code in completed work.

Remove:

```ts
console.log(...)
console.debug(...)
debugger
```

unless logging is intentionally part of the application behavior.

---

# 59. Dependencies

Before installing a new dependency:

1. check existing project dependencies;
2. determine whether the existing stack already solves the problem;
3. prefer current project libraries;
4. avoid unnecessary overlapping packages.

Do not install a new library for functionality that can reasonably be implemented with an existing dependency.

---

# 60. shadcn Before Custom Complex UI Primitive

When a suitable shadcn component already exists for:

- dialogs;
- sheets;
- tooltips;
- dropdowns;
- accordions;
- forms;
- inputs;
- buttons;
- sidebars;

prefer using the established primitive rather than rebuilding accessibility and interaction manually.

Application-specific composition should remain outside `components/ui`.

---

# 61. Change Scope

Do not perform unrelated refactoring while implementing a focused task.

A change to Home should not silently trigger:

- unrelated Dashboard refactoring;
- global naming migrations;
- dependency upgrades;
- styling rewrites;
- folder reorganizations unrelated to the requested task.

Keep modifications intentional and traceable.

---

# 62. Architecture Changes

If a requested implementation conflicts with this architecture, prefer adapting the implementation to the architecture.

Do not silently violate boundaries for convenience.

If a real requirement demonstrates that an architectural rule no longer fits the project, update the architecture deliberately instead of creating one-off exceptions everywhere.

---

# 63. Recommended Decision Process

Before creating or moving a file, ask:

### Step 1 — Who owns this?

Is it owned by:

- one page;
- one component domain;
- multiple independent domains;
- application infrastructure?

### Step 2 — Where should it live?

One page:

```text
src/app/.../<page>/
```

One component domain:

```text
src/components/<domain>/
```

Independent shared domains:

```text
src/<appropriate-global-directory>/
```

UI primitive:

```text
src/components/ui/
```

Infrastructure:

```text
src/lib/
```

### Step 3 — Is another layer actually necessary?

Do not create:

```text
api/
service/
repository/
mapper/
adapter/
```

unless each layer has a distinct responsibility.

### Step 4 — Does something equivalent already exist?

Search first.

Reuse or promote before duplicating.

---

# 64. Example: Page-Specific Feature

Correct:

```text
src/app/(public)/events/
├── components/
│   ├── EventFilters.tsx
│   └── EventsGrid.tsx
├── hooks/
│   └── useEventFilters.ts
├── services/
│   └── events.service.ts
├── types/
│   └── events.types.ts
├── view/
│   └── EventsView.tsx
├── viewmodels/
│   └── events.viewmodel.ts
└── page.tsx
```

All of these exist specifically for Events.

They remain together.

---

# 65. Example: Reusable Component Domain

Correct:

```text
src/components/banners/
├── BannerContainer.tsx
├── BannerCard.tsx
├── BannerCarousel.tsx
├── hooks/
│   └── useBannerPagination.ts
├── types/
│   └── banner.types.ts
├── utils/
│   └── formatBannerLabel.ts
└── index.ts
```

Do not scatter these files throughout global technical directories.

---

# 66. Example: Truly Global Utility

If the same currency formatter is used independently by:

```text
Dashboard
Events
Donations
Banners
```

then this is appropriate:

```text
src/utils/formatCurrency.ts
```

That utility now belongs to the application rather than one feature.

---

# 67. Example: Invalid Cross-Page Dependency

Incorrect:

```text
src/app/(public)/home/
    ↓
imports
    ↓
src/app/(public)/events/components/EventCard.tsx
```

Correct:

```text
src/components/event-card/
```

Then:

```text
Home ─────┐
          ├──> EventCard
Events ───┘
```

---

# 68. Example: Unnecessary Architecture

Avoid:

```text
home/
├── api/
│   └── home.api.ts
├── repositories/
│   └── home.repository.ts
├── services/
│   └── home.service.ts
├── models/
│   └── home.model.ts
├── mappers/
│   └── home.mapper.ts
├── viewmodels/
│   └── home.viewmodel.ts
├── view/
│   └── HomeView.tsx
└── page.tsx
```

when every layer only forwards data.

Prefer:

```text
home/
├── services/
│   └── home.service.ts
├── view/
│   └── HomeView.tsx
└── page.tsx
```

if that is all the feature actually needs.

---

# 69. Tests and Validation

When a meaningful code change is completed, run the available validation scripts when possible.

Expected checks include:

```bash
npm run lint
npm run typecheck
npm run build
```

Do not claim a check passed if it was not executed successfully.

If validation cannot run because of environment limitations, dependency installation, network restrictions, or unrelated existing failures, state that clearly.

---

# 70. Fix Scope During Validation

If lint, typecheck, or build reveals an issue caused by the current change, fix it.

If validation reveals unrelated pre-existing issues, do not silently refactor unrelated parts of the application.

Report the unrelated issue separately when appropriate.

---

# 71. Generated Files

Do not treat build artifacts as source code.

Examples:

```text
.next/
dist/
build/
coverage/
```

Do not modify generated artifacts manually.

Source changes must be made in the actual application code.

---

# 72. Package and Configuration Files

Do not change:

```text
package.json
tsconfig.json
next.config.*
components.json
eslint configuration
Tailwind configuration
```

unless the requested change genuinely requires it.

Infrastructure changes have project-wide impact and must remain intentional.

---

# 73. Security

Do not commit:

- credentials;
- tokens;
- API keys;
- passwords;
- private certificates;
- environment secrets.

Use environment variables or the project's established secret-management mechanism.

Do not expose server-only secrets to Client Components.

---

# 74. Environment Variables

Client-exposed variables and server-only variables must remain clearly separated.

Do not add public exposure prefixes to secrets simply to access them from client code.

Move sensitive operations to server-side code when necessary.

---

# 75. Error Handling

Handle errors at the appropriate ownership level.

Do not silently swallow errors.

Do not expose low-level infrastructure details directly to users.

User-facing error states should remain understandable.

Technical details may be logged through the project's intended logging mechanism when appropriate.

---

# 76. Loading States

Use loading states when asynchronous interactions require them.

Prefer route-level Next.js loading mechanisms for route loading when appropriate.

Prefer component-level loading indicators for local asynchronous actions.

Do not introduce global loading state for a local action.

---

# 77. Data Transformations

Transform data where the transformation responsibility belongs.

Presentation-specific transformation:

```text
ViewModel
```

Feature/data orchestration transformation:

```text
Service
```

Reusable domain-independent formatting:

```text
global utility
```

Component-specific formatting:

```text
component domain utility
```

Avoid performing large transformations directly inside JSX.

---

# 78. File Creation Rule

Never create a directory or file just because an architectural template contains it.

Create files because the feature has a real responsibility requiring them.

Architecture grows with the application.

It must not anticipate unnecessary complexity.

---

# 79. Public API of a Module

Treat each page or component domain as a small module.

Its internal structure should remain private whenever possible.

Expose only what outside consumers actually need.

This reduces coupling and makes refactoring safer.

---

# 80. Code Review Mental Checklist

Before considering an implementation complete, verify:

- Is every file owned by the correct page/domain?
- Did page-specific code remain inside the page?
- Did component-specific code remain beside the component?
- Did I create unnecessary global code?
- Did I create unnecessary architectural layers?
- Is another page importing page internals?
- Did I duplicate an existing component or utility?
- Should any duplicated implementation be promoted?
- Did I put application components inside `components/ui` incorrectly?
- Did I modify generated shadcn code unnecessarily?
- Does each authored file contain only one React component?
- Is any component becoming too large?
- Is the code readable without opening ten files?
- Is state located close to the owner?
- Are Client Components limited to where they are actually required?
- Are types located beside their owner?
- Are utilities located beside their owner?
- Are hooks located beside their owner?
- Are global directories being used only for genuinely global responsibilities?
- Are imports respecting architectural boundaries?
- Is there unused/debug code?
- Did lint/typecheck/build pass when available?

---

# 81. Strictly Forbidden Patterns

Unless explicitly required by a task, do NOT:

- create `src/components/shared`;
- put global code under `src/app`;
- import internal code from one page into another page;
- make a page depend on another page implementation;
- move page-specific types to global types;
- move component-specific hooks to global hooks;
- create architectural layers that only forward calls;
- create empty architectural directories;
- create multiple authored React components in one file;
- duplicate an existing reusable component without checking the codebase;
- create global abstractions for hypothetical future reuse;
- put business-specific components inside `components/ui`;
- move shadcn components outside `components/ui`;
- refactor generated shadcn code solely for line count;
- introduce new dependencies without checking existing options;
- use `any` without a valid reason;
- leave debug code in completed implementation;
- perform unrelated refactors during focused tasks;
- create deeply fragmented code that requires navigating many files to understand a simple flow.

---

# 82. Preferred Architectural Mindset

The architecture should optimize for:

```text
discoverability
+
ownership
+
colocation
+
isolation
+
readability
+
maintainability
```

Not for:

```text
maximum number of layers
+
maximum abstraction
+
maximum folder separation
```

A developer should normally be able to understand a page by opening that page's directory.

A developer should normally be able to understand a global component by opening that component's directory.

The filesystem should explain the architecture naturally.

---

# 83. Final Rule

When deciding between two architectures that are both technically valid, prefer the one that:

1. keeps related code together;
2. requires fewer unnecessary files;
3. preserves clear responsibilities;
4. keeps features isolated;
5. is easier for another developer to understand;
6. is easier to delete or refactor safely;
7. avoids duplication;
8. follows the existing project stack and conventions.

The best architecture for this project is not the most sophisticated one.

It is the simplest architecture that keeps responsibilities clear and the codebase maintainable.

