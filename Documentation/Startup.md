# Local startup

2026-11-30. Root `pnpm start` runs the Nest backend from TypeScript with `ts-node` in transpile-only mode and runs Next.js in development mode on port 3001 with Fast Refresh. Use `pnpm run build:all` to build both apps for production. Nest still connects to MongoDB and runs its startup seeders before the API listens.

2026-11-30. The Windows backend listens on port 55000 in the local configuration. Copy `frontend/.env.example` to `frontend/.env.local` before building the frontend. Next.js embeds `NEXT_PUBLIC_API_URL` at build time. Without it the bundle falls back to port 3000, where a Windows port proxy can accept the connection and stall. A signed-out request to `http://localhost:55000/auth/me` should return HTTP 401 promptly.
