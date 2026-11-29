# HR System

A human resources management system built by a 22-person team. It brings employee profiles, organization structure, leave, payroll, performance, recruitment, and time management into one application.

## Time management

- [Time-management frontend](frontend/app/modules/time-management)
- [Time-management API](backend/src/time-management)
- [Original time-management requirements](requirements/Time_Management.md)

## Run locally

### 1. Install dependencies

Install Node.js 26, pnpm 12.23 or newer within pnpm 12, and MongoDB Community Server. Start MongoDB on port 27017. Then open a terminal in the repository root, where `pnpm-workspace.yaml` lives, and run:

```sh
pnpm run install:all
```

This installs dependencies for the root, backend, and frontend using the shared lockfile. The direct equivalent is `pnpm --filter . --filter ./backend --filter ./frontend install --frozen-lockfile`.

### 2. Create the environment files

Copy [backend/.env.example](backend/.env.example) to `backend/.env` and [frontend/.env.example](frontend/.env.example) to `frontend/.env.local`. You can do this in your editor on Windows, macOS, or Linux.

- In `backend/.env`, set `MONGODB_URI` to your local development database. The example uses `hr_system`. The backend inserts starter data on startup, so use a development database.
- Replace the `JWT_SECRET` placeholder with the output of `node -p "require('node:crypto').randomBytes(32).toString('hex')"`. You can leave `JWT_EXPIRES_IN=24h` as-is.
- Keep `PORT=55000` and the frontend URLs from the examples for the default setup. If you change `PORT`, update all three frontend URLs to match, keeping the `/api` suffix where shown.

### 3. Start the application

Run these commands from the repository root in two separate terminals:

```sh
pnpm --dir backend start:dev
pnpm --dir frontend dev
```

Open [the app](http://localhost:3001) or [the API documentation](http://localhost:55000/swagger).

### 4. Create demo employee accounts

With MongoDB running and `backend/.env` configured, run this from the repository root:

```sh
pnpm run seed:demo-employees
```

The command creates one active employee for each of the 11 non-candidate roles. It prints each new account's email and randomly generated password. Save those credentials for local testing and use them on the [sign-in page](http://localhost:3001/login). Rerunning the command keeps existing passwords. The seeder requires a local MongoDB URI with a database name.

From inside `backend`, you can run the same TypeScript file directly:

```sh
node --env-file=.env -r ts-node/register/transpile-only src/seeds/seed-demo-employees.ts
```

## Repository guide

| Path | Contents |
| --- | --- |
| [Backend](backend) | NestJS API with MongoDB and Mongoose |
| [Frontend](frontend) | Next.js application and shared UI |
| [Requirements](requirements/Index.md) | Original project requirements by module |
