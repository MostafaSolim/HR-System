# Backend

The NestJS API uses MongoDB and Mongoose. Follow the [root setup guide](../README.md#run-locally) to configure the database and start the API. Swagger is served at `http://localhost:55000/swagger`.

Run these commands from `backend/`.

| Command | Purpose |
| --- | --- |
| `pnpm start:dev` | Start in watch mode |
| `pnpm build` | Compile the API |
| `pnpm test` | Run unit tests |
| `pnpm test:e2e` | Run end-to-end tests |

See [authentication](src/auth/README.md) for guards, roles, and the user registry.
