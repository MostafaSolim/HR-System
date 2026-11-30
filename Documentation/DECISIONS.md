# Project decisions

- Restore the backend and frontend builds as the first step in reviving FullHRSystem.

- Keep the GitHub landing page focused on the team project and the time-management contribution. Preserve original requirements as historical reference.

- Oxlint replaces ESLint in the backend and frontend. Verify startup by running Nest and checking its HTTP endpoint before reporting success.

- Use the downloaded **HR system Requirments - Time Management.pdf** to validate time management. A shift on a configured holiday must not produce a no-show or attendance penalty.

- Attendance scope: complete the shift calendar, alerts and approvals, scheduling and punch rules, mobile and terminal capture with reconnect sync, reporting and exports, and operational integrations, audit and backup retention. Biometric capture is excluded.

- Attendance decisions: employee assignments override position assignments, which override department assignments. Escalate pending requests 48 hours before payroll cutoff and notify HR and the current approver. Access exports must be native .accdb files.

- Organize time management by feature, including shifts, shift types, assignments, overtime, and attendance. Preserve existing API routes and payroll integration when moving code.
