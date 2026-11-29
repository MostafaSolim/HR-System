# Frontend

The Next.js App Router application runs on port 3001. Follow the [root setup guide](../README.md#run-locally) to start it with the API.

- [`app/modules/`](app/modules) contains the HR module routes.
- [`shared/`](shared) contains components, hooks, types, and the API client. Use the shared entry points where available, such as `@/shared/components` and `@/shared/hooks`.
- The [root layout](app/layout.tsx) mounts the notification provider and toast container. Client components can use `useNotification` from `@/shared/hooks/useNotification` to show success, error, warning, or info messages. The [navbar bell](shared/components/NotificationBell/NotificationBell.tsx) displays notifications fetched from the API.

From `frontend/`, run `pnpm lint` and `pnpm type-check` for local checks, or `pnpm build` for a production build.
