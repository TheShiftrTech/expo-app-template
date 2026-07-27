# App Structure Guide

This project is an Expo + React Native application built with a feature-based architecture.

The primary goals of this structure are:

- Scalability
- Maintainability
- Clear separation of concerns
- Predictable file organization
- Reusable UI components
- Minimal duplication

---

# Tech Stack

- Expo
- React Native
- Expo Router
- TypeScript
- React Query
- Zustand
- React Hook Form
- Zod
- Axios
- MMKV
- Uniwind (Tailwind v4)

---

# Folder Structure

```
src
├── app/
├── components/
├── config/
├── constants/
├── enums/
├── features/
├── lib/
├── providers/
├── screens/
├── services/
├── store/
├── types/
└── utils/
```

---

# Folder Responsibilities

## app/

Contains Expo Router routes only.

Responsibilities:

- Navigation
- Route definitions
- Layout files

Avoid placing business logic here.

---

## components/

Contains reusable UI components.

These components should be presentation-focused and reusable across the application.

Examples:

```
Button
Input
Avatar
Modal
Card
BottomSheet
Typography
```

UI components should not contain feature-specific business logic.

---

## features/

Contains all business logic grouped by domain.

Example:

```
features/
    auth/
    profile/
    payment/
```

Each feature may contain:

```
components/
hooks/
services/
schema/
types/
utils/
```

Feature components may compose reusable UI components.

---

## screens/

Contains screen-level components.

A screen should:

- Fetch feature data
- Compose feature components
- Handle navigation
- Coordinate page layout

A screen should not contain reusable business components.

---

## services/

Contains shared services.

Examples:

- API client
- Authentication client
- Shared network utilities

Feature-specific services belong inside the corresponding feature.

---

## store/

Contains global Zustand stores.

Only global application state belongs here.

Feature-local state should remain inside the feature whenever possible.

---

## lib/

Contains third-party configuration.

Examples:

```
axios.ts
query-client.ts
storage.ts
```

---

## providers/

Contains React providers.

Examples:

- Query Provider
- Theme Provider
- Authentication Provider

---

## utils/

Contains shared utility functions.

Examples:

```
formatDate()
capitalize()
sleep()
```

Utilities must be framework-independent whenever possible.

---

## constants/

Application-wide constants.

---

## enums/

Shared enums.

---

## types/

Global shared TypeScript types.

Feature-specific types belong inside their feature.

---

# Component Rules

There are two categories of components.

## Shared UI Components

Location:

```
src/components/
```

Examples:

- Button
- Input
- Badge
- Avatar
- Card

These should:

- Be reusable
- Be stateless whenever possible
- Not know about application business logic

---

## Feature Components

Location:

```
src/features/<feature>/components/
```

Examples:

```
LoginForm
ProfileForm
PaymentSummary
```

Feature components may:

- Fetch data
- Use feature hooks
- Compose UI components
- Contain feature-specific logic

---

# Naming Conventions

## Components

Use PascalCase.

```
LoginForm.tsx
ProfileHeader.tsx
UserAvatar.tsx
```

---

## Hooks

Use camelCase.

```
useLogin.ts
useProfile.ts
```

---

## Services

Use dot notation.

```
auth.service.ts
profile.service.ts
```

---

## Utilities

```
date.utils.ts
string.utils.ts
```

---

## Schemas

```
login.schema.ts
profile.schema.ts
```

---

## Types

```
auth.types.ts
profile.types.ts
```

---

# Feature Structure

Every feature should follow this layout whenever applicable.

```
auth/
    components/
    hooks/
    schema/
    services/
    types/
    utils/
```

Folders should only be created when needed.

Avoid empty folders.

---

# State Management

## Global State

Use Zustand only for global application state.

Examples:

- Authentication
- Theme
- User session

Avoid storing temporary UI state globally.

---

## Server State

Use React Query.

Do not duplicate server state inside Zustand.

---

## Forms

Use:

- React Hook Form
- Zod

Validation schemas should remain close to the feature.

Example:

```
features/auth/schema/login.schema.ts
```

---

# Networking

- Axios is the HTTP client.
- Shared Axios configuration belongs in `lib/`.
- Feature-specific API logic belongs inside feature services.

Example:

```
lib/
    axios.ts

features/
    auth/
        services/
            auth.service.ts
```

---

# AI Agent Instructions

Before creating any new file:

1. Determine whether it belongs to a feature or is globally reusable.
2. Prefer feature-local implementations first.
3. Promote code to shared only after it is reused by multiple features.
4. Never place business logic inside `src/components`.
5. Do not duplicate utilities, hooks, or services.
6. Reuse existing components whenever possible.
7. Follow the established naming conventions.
8. Keep files focused on a single responsibility.
9. Prefer composition over inheritance.
10. Keep folder structure consistent with existing features.

---

# Decision Guide

Is it reusable UI?

→ `components/`

Is it business-specific?

→ `features/<feature>/`

Is it global state?

→ `store/`

Is it shared utility?

→ `utils/`

Is it third-party configuration?

→ `lib/`

Is it a page?

→ `screens/`

Is it navigation?

→ `app/`

---

# General Principles

- Keep components small.
- Prefer composition.
- Avoid duplicated code.
- Keep business logic inside features.
- Keep UI generic.
- Favor readability over clever abstractions.
- Add new shared modules only when reuse is proven.