# Authentication

The [auth controller](auth.controller.ts) handles registration, login, current-user lookup, logout, and password changes. Login sets the JWT in an HTTP-only `token` cookie. The API contract is available in Swagger when the backend runs.

Protect routes with `JwtAuthGuard`. To restrict a route by role, pair it with `RolesGuard` and the `@Roles(...)` decorator. See the [guards](guards) and [role mapping](utils) for their behavior.

The [user registry](services/user-registry.service.ts) maps user types to the models and role information used during authentication. The registry configures employee and candidate user types. [AuthModule](auth.module.ts) exports the auth service, guards, and registry for other modules. See the [root setup guide](../../../README.md#run-locally) for JWT configuration.
