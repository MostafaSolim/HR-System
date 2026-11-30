# Time management requirements review

The downloaded **HR system Requirments - Time Management.pdf** has 20 user stories and 25 business rules. The original PDF in Downloads was checked directly on 2026-11-30.

| PDF area | Implementation and remaining checks |
| --- | --- |
| BR-TM-02–05, 19 | Attendance resolves employee, position and department assignments in that order. It applies stored weekday patterns. Active holiday ranges, weekly rest entries and approved leave suppress exceptions and no-shows. Open-ended and expired terms are evaluated by their dates. Verify the full assignment lifecycle and run the employee calendar end to end. Split shifts, rotating cycles and flex scheduling remain incomplete. |
| BR-TM-06–07, 10–14 | Web clocking uses the authenticated employee and server time. It can close a previous day's overnight shift. Manual attendance, exception checks and correction requests already have endpoints. Device ingestion and reconnect, device metadata, complete rounding and punch-window policy, and missed-punch alerting still need verification or implementation. |
| BR-TM-01, 15–18, 20 | Correction and time-exception approval endpoints exist. Automatic escalation, permission date/duration validation and approved overtime/short-time payroll effects remain unverified. |
| BR-TM-08–09, 21–23 | Lateness and overtime rule configuration and repeated-lateness reporting exist. Payroll reads the monthly workday count and gets unpaid leave from Leaves. Its execution service does not call the attendance absence or overtime counters. Daily cross-module sync and Excel/Access/Text reporting remain incomplete or unverified. |
| BR-TM-24–25 | Full audit coverage and continuous backup retention are unverified. |

Absence is counted per completed scheduled date. Duplicate attendance records and punches on non-working days cannot offset a missing date. A partial punch is handled as an attendance exception.

## CodeGraph verification

| Status | Time-management paths |
| --- | --- |
| Wired | The employee clock screen calls the authenticated punch endpoint, which creates or appends attendance and reevaluates exceptions. The attendance service checks holiday ranges, approved leave and scheduled weekdays. Payroll execution calls the working-day count and reads unpaid leave from Leaves. |
| Partial | The absence calculation has a regression-test caller only. The overtime-hours calculation has no production caller. The escalation and shift-expiry handlers are callable manually. Repeated-lateness reports have an API endpoint. The employee calendar now calls the authenticated employee schedule endpoint, which resolves applicable assignments. |
| No implementation located | Automatic escalation and daily cross-module synchronization, split or rotating shift execution, biometric/offline device synchronization, complete Excel/Access/Text report exports, and backup retention. Backup retention may be configured outside this repository. |

This is a source-level check. A wired path still needs a live check before it can be marked verified end to end.

## Current priorities (2026-11-30)

- Payroll execution reads working days and unpaid leave. It still needs to consume attendance no-shows, overtime, and approved short-time adjustments.
- The shift-assignment controller declares approval and cancellation on the same PUT route. Approval needs a distinct route, and the full status lifecycle still needs verification.
- The escalation and shift-expiry handlers have manual entry points. Automatic runs and missed-punch delivery still need end-to-end verification.


## HR workspace navigation

2026-11-30. HR Manager saw Time Management twice because Home added it once for privileged roles and again for all employees. The module landing page also hid every management link behind an HR Admin/System Admin check. The hub now follows controller role permissions. The local Swagger document at port 55000 registered 43 Time Management paths, including overtime at `/time-management/overtime`.

2026-11-30. Home and Recruitment link to the existing employee Onboarding workspace. The signed-contract list and employee checklist still call unregistered endpoints (`GET /recruitment/onboarding/contracts` and `POST /recruitment/onboarding/create`). The tracker now uses the authenticated user ID and role array. HR managers and HR employees can review employee trackers, and department users can view their own.

2026-11-30. The Downloads PDF is the source for Time Management role assignments. The hub and route guard now share page permissions. Shift setup follows US 2, shift assignment and holiday setup follow US 1 and US 17, and policy edits follow US 3, US 10 and US 11. The existing reports page still needs employee overtime results and Payroll Specialist report access (US 19).
