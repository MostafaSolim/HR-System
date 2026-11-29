# Backend sweep

## Route inventory

The running Nest application published 539 unique method/path combinations in OpenAPI. Swagger UI and its document are separate from these controller operations.

| Route prefix | OpenAPI operations |
|---|---:|
| / | 1 |
| auth | 5 |
| employee-profile | 17 |
| organization-structure | 52 |
| time-management | 80 |
| payroll-configuration | 85 |
| recruitment | 130 |
| leaves | 42 |
| payroll-execution | 19 |
| payroll-tracking | 34 |
| performance | 74 |

JWT authentication now applies globally. The only controller exceptions are the root health check, registration and login. Time management also applies its existing role metadata.

## Validation and access findings

| Gap | Impact | Status |
|---|---|---|
| Time management skipped token and role checks | Employee and administrative actions lacked their declared access controls | Global JWT guard and controller role guard enabled |
| DTO bounds vary by module | Oversized inputs and out-of-range values can reach services | In 139 DTO files, a property-level decorator scan found 406 strings without a length bound, 86 numbers without both numeric bounds, and 44 arrays without a size bound. Counts are candidates because service and custom validators were outside this scan. |
| No global DTO validation pipe | Decorators depend on local pipe treatment | Enabled the existing auth DTO constraints. Review other per-route body shapes before changing the global policy. |
| Object ownership and list limits vary by operation | Login and role checks alone cannot establish record-level access | Verify the ownership rules, intended list limits, and pagination contracts per resource |

The sweep covered startup, route registration, controller auth defaults, and static DTO bounds. Per-field normalization, database-side constraints, authenticated ownership across the resource set, and list pagination remain open. The authentication change makes time-management endpoints return 401 for missing credentials and 403 for missing required roles.

## Startup

TimeManagementModule imports the payroll configuration module to make its exported service available. The default HR department upsert sets its active flag once so MongoDB accepts it on a fresh database. Start and smoke-test with a local MongoDB instance using the existing MONGODB_URI setting.
