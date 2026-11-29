# Time management requirements review

The downloaded **HR system Requirments - Time Management.pdf** has 20 user stories and 25 business rules.

| PDF area | Implementation and remaining checks |
| --- | --- |
| BR-TM-02–05, 19 | Attendance resolves employee, position and department assignments in that order. It applies stored weekday patterns. Active holiday ranges, weekly rest entries and approved leave suppress exceptions and no-shows. Open-ended and expired terms are evaluated by their dates. Verify assignment lifecycle and employee calendar presentation. Split shifts, rotating cycles and flex scheduling remain incomplete. |
| BR-TM-06–07, 10–14 | Web clocking uses the authenticated employee and server time. It can close a previous day's overnight shift. Manual attendance, exception checks and correction requests already have endpoints. Device ingestion and reconnect, device metadata, complete rounding and punch-window policy, and missed-punch alerting still need verification or implementation. |
| BR-TM-01, 15–18, 20 | Correction and time-exception approval endpoints exist. Automatic escalation, permission date/duration validation and approved overtime/short-time payroll effects remain unverified. |
| BR-TM-08–09, 21–23 | Lateness and overtime rule configuration and repeated-lateness reporting exist. Payroll reads the monthly workday count and gets unpaid leave from Leaves. Its execution service does not call the attendance absence or overtime counters. Daily cross-module sync and Excel/Access/Text reporting remain incomplete or unverified. |
| BR-TM-24–25 | Full audit coverage and continuous backup retention are unverified. |

Absence is counted per completed scheduled date. Duplicate attendance records and punches on non-working days cannot offset a missing date. A partial punch is handled as an attendance exception.

## CodeGraph verification

| Status | Time-management paths |
| --- | --- |
| Wired | The employee clock screen calls the authenticated punch endpoint, which creates or appends attendance and reevaluates exceptions. The attendance service checks holiday ranges, approved leave and scheduled weekdays. Payroll execution calls the working-day count and reads unpaid leave from Leaves. |
| Partial | The absence calculation has a regression-test caller only. The overtime-hours calculation has no production caller. The escalation and shift-expiry handlers are callable manually. Repeated-lateness reports have an API endpoint. The employee calendar still calls the admin-only assignment API and uses that same API for shift details. |
| No implementation located | Automatic escalation and daily cross-module synchronization, split or rotating shift execution, biometric/offline device synchronization, complete Excel/Access/Text report exports, and backup retention. Backup retention may be configured outside this repository. |

This is a source-level check. A wired path still needs a live check before it can be marked verified end to end.
