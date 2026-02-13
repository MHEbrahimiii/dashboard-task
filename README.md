# Dummy Dashboard

A modern dashboard app built with Next.js (App Router), React, TypeScript, Chakra UI, and React Query.  
Data is fetched from the public [DummyJSON API](https://dummyjson.com).

## Features

- Login flow with token stored in `localStorage`
- Protected dashboard layout with redirect to `/login` if unauthenticated
- Dashboard overview cards and recent activity section
- Users page with client-side search
- Products page with category filter and search
- Loading, empty, and error states with retry support
- Responsive layout for desktop and mobile

## Tech Stack

- Next.js `16.1.6`
- React `19.2.3`
- TypeScript
- Chakra UI `2.8.2`
- TanStack React Query `5.90.20`

## Project Structure

```text
src/
  app/
    dashboard/page.tsx
    login/page.tsx
    products/page.tsx
    users/page.tsx
    layout.tsx
  components/
    Layout.tsx
    Providers.tsx
    ErrorState.tsx
    EmptyState.tsx
    LoadingState.tsx
  constants/index.ts
  hooks/useApiQuery.ts
  lib/api.ts
  theme/index.ts
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Install

```bash
npm install
```

### Run in development

```bash
npm run dev
```

App URL:

```text
http://localhost:3000
```

### Build and run production

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

## Test Credentials

Use the credentials shown on the login page:

- Username: `emilys`
- Password: `emilyspass`

## API Endpoints Used

- `POST /auth/login`
- `GET /users?limit=...`
- `GET /products?limit=...`

Base URL: `https://dummyjson.com`

## Notes

- Auth state key: `authToken` (stored in browser `localStorage`)
- Default page limits are defined in `src/constants/index.ts`
- API client and TypeScript models are in `src/lib/api.ts`
