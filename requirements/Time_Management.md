# Project Checklist — Time Management

> Generated from the uploaded HTML/spreadsheet export. CSS, boilerplate, and visual styling were ignored; table content was preserved as implementation requirements.

## 1. Project Overview & Scope
- **Core Objective:** Implement shift planning, attendance capture, corrections, overtime/short-time handling, holidays/rest days, reporting, and payroll synchronization.
- **Target Audience/User Roles:** Employee, Employee/Line Manager/Payroll Officer, Employee/System Admin, HR Admin, HR Admin/Manager, HR Manager, HR Manager/System Admin, HR or Payroll Officer, Line Manager, Line Manager/HR Admin, Manager, System, System Admin, System Admin/HR Admin
- **Source Coverage:** 42 non-empty extracted table rows; 40 actionable requirement/action rows converted into checklist items.

## 2. Functional Requirements Checklist

### General Requirements
- [ ] **Shift Assignment Management:** Implement/support this requirement exactly as described in the source row.
  - **#:** 1
  - **User Stories Needed (IDs/titles):** As a System Admin/HR Admin, I want to assign shifts to employees (individually, by department, or by position) and manage their statuses (Approved, Cancelled, Expired, etc.) so that work schedules are properly maintained and updated.
  - **Inputs Needed from Other Sub‑Systems:** Employee Profile, Organizational Structure
  - **Downstream Sub‑Systems Depending on This Output:** Time Management
  - **Key BRs (IDs):** BR-TM-02, BR-TM-05, BR-TM-03, BR-TM-04
  - **BR ID:** BR-TM-01
  - **BR:** Roles for time management must be defined by the System Admin. Line Managers and HR approve or reject time management permissions.
- [ ] **Shift Configuration & Types:** Implement/support this requirement exactly as described in the source row.
  - **#:** 2
  - **User Stories Needed (IDs/titles):** As an HR Manager/System Admin, I want to define and configure shift types (Normal, Split, Overnight, Rotational, etc.) and their corresponding names so that different work arrangements are supported consistently.
  - **Downstream Sub‑Systems Depending on This Output:** Time Management
  - **Key BRs (IDs):** BR-TM-03, BR-TM-04
  - **BR ID:** BR-TM-02
  - **BR:** Shifts must be assigned per employee for a defined term and hold statuses (Approved, Cancelled, Entered, Expired, Postponed, Rejected, Submitted).
- [ ] **Custom Scheduling Rules:** Implement/support this requirement exactly as described in the source row.
  - **#:** 3
  - **User Stories Needed (IDs/titles):** As an HR Manager, I want to define flexible and custom scheduling rules (e.g., flex-in/flex-out hours, custom weekly patterns like 4 days on/3 off) so that the organization can accommodate diverse work styles.
  - **Downstream Sub‑Systems Depending on This Output:** Time Management
  - **Key BRs (IDs):** BR-TM-04, BR-TM-10
  - **BR ID:** BR-TM-03
  - **BR:** The system must support multiple shift types (Normal, Split, Overnight, Mission, Rotational) with start and end dates.
- [ ] **Shift Expiry Notifications:** Implement/support this requirement exactly as described in the source row.
  - **#:** 4
  - **User Stories Needed (IDs/titles):** As an HR Admin, I want to be notified when a shift assignment is nearing expiry so that schedules can be renewed or reassigned.
  - **Inputs Needed from Other Sub‑Systems:** Time Management
  - **Downstream Sub‑Systems Depending on This Output:** Notifications
  - **Key BRs (IDs):** BR-TM-05
  - **BR ID:** BR-TM-04
  - **BR:** The system must support multiple shift names (Fixed Core Hours, Flex-Time, Rotational, Split, Custom Weekly Patterns, Overtime).
- [ ] **Clock-In/Out:** Implement/support this requirement exactly as described in the source row.
  - **#:** 5
  - **User Stories Needed (IDs/titles):** As an Employee, I want to clock in/out using ID
  - **Inputs Needed from Other Sub‑Systems:** External Excel Sheet
  - **Downstream Sub‑Systems Depending on This Output:** Time Management
  - **Key BRs (IDs):** BR-TM-06
  - **BR ID:** BR-TM-05
  - **BR:** Shift schedules must be assignable by Department, Position, or Individual.
- [ ] **Manual Attendance Correction:** Implement/support this requirement exactly as described in the source row.
  - **#:** 6
  - **User Stories Needed (IDs/titles):** As a Line Manager, I want to record or correct attendance manually so that missing punches can be updated accurately.
  - **Inputs Needed from Other Sub‑Systems:** Organizational Structure
  - **Downstream Sub‑Systems Depending on This Output:** Time Management
  - **Key BRs (IDs):** BR-TM-06, BR-TM-24
  - **BR ID:** BR-TM-06
  - **BR:** Time-in/out must be captured via Biometric, Web Login, Mobile App (GPS optional), or Manual Input (with audit trail).
- [ ] **Flexible Punch Handling:** Implement/support this requirement exactly as described in the source row.
  - **#:** 7
  - **User Stories Needed (IDs/titles):** As an Employee/System Admin, I want to support multiple clock-ins/outs per day or restrict to first-in/last-out, so that the system adapts to different work styles.
  - **Inputs Needed from Other Sub‑Systems:** Time Management
  - **Downstream Sub‑Systems Depending on This Output:** Time Management
  - **Key BRs (IDs):** BR-TM-11
  - **BR ID:** BR-TM-07
  - **BR:** Attendance data must follow HR rounding rules (nearest interval, ceiling/floor, alignment, first in/last out).
- [ ] **Missed Punch Management:** Implement/support this requirement exactly as described in the source row.
  - **#:** 8
  - **User Stories Needed (IDs/titles):** As an Employee/Line Manager/Payroll Officer, I want the system to flag missed punches and send alerts
  - **Inputs Needed from Other Sub‑Systems:** Time Management
  - **Downstream Sub‑Systems Depending on This Output:** Notifications, Payroll
  - **Key BRs (IDs):** BR-TM-14
  - **BR ID:** BR-TM-08
  - **BR:** Overtime/Short Time must be calculated according to organizational policies (types, categories, implementation rules, calculation methods).
- [ ] **Attendance-to-Payroll Sync:** Implement/support this requirement exactly as described in the source row.
  - **#:** 9
  - **User Stories Needed (IDs/titles):** As an HR Admin, I want attendance records to sync daily with payroll and leave systems so that data remains consistent.
  - **Inputs Needed from Other Sub‑Systems:** Time Management
  - **Downstream Sub‑Systems Depending on This Output:** Payroll, Leaves
  - **Key BRs (IDs):** BR-TM-22
  - **BR ID:** BR-TM-09
  - **BR:** Early/Lateness per shift must follow HR rules (grace period, penalty thresholds, escalation).
- [ ] **Overtime & Short Time Configuration:** Implement/support this requirement exactly as described in the source row.
  - **#:** 10
  - **User Stories Needed (IDs/titles):** As an HR Manager, I want to configure overtime and short-time rules (including weekend, holiday, and pre-approval types) so that attendance and payroll comply with policies.
  - **Downstream Sub‑Systems Depending on This Output:** Time Management
  - **Key BRs (IDs):** BR-TM-08
  - **BR ID:** BR-TM-10
  - **BR:** The system must restrict early/late clock-ins based on configured shifts and rules.
- [ ] **Lateness & Penalty Rules:** Implement/support this requirement exactly as described in the source row.
  - **#:** 11
  - **User Stories Needed (IDs/titles):** As an HR Manager, I want to set grace periods, lateness thresholds, and automatic deductions so that penalties are applied fairly and consistently.
  - **Downstream Sub‑Systems Depending on This Output:** Time Management
  - **Key BRs (IDs):** BR-TM-09
  - **BR ID:** BR-TM-11
  - **BR:** The system must allow multiple punches per day, or alternatively use first in/last out.
- [ ] **Repeated Lateness Handling:** Implement/support this requirement exactly as described in the source row.
  - **#:** 12
  - **User Stories Needed (IDs/titles):** As an HR Admin/Manager, I want the system to flag repeated lateness for disciplinary tracking so that repeated offenders can be identified.
  - **Inputs Needed from Other Sub‑Systems:** Time Management
  - **Downstream Sub‑Systems Depending on This Output:** Performance Management
  - **Key BRs (IDs):** BR-TM-09, BR-TM-16
  - **BR ID:** BR-TM-12
  - **BR:** Clock-ins must be tagged with location, terminal ID, or device.
- [ ] **Attendance Correction Requests:** Implement/support this requirement exactly as described in the source row.
  - **#:** 13
  - **User Stories Needed (IDs/titles):** As an Employee, I want to submit correction requests for missing or incorrect punches and track their approval status.
  - **Inputs Needed from Other Sub‑Systems:** Time Management
  - **Downstream Sub‑Systems Depending on This Output:** Time Management
  - **Key BRs (IDs):** BR-TM-15
  - **BR ID:** BR-TM-13
  - **BR:** Attendance devices must sync automatically once reconnected online.
- [ ] **Time Exception Approval Workflow:** Implement/support this requirement exactly as described in the source row.
  - **#:** 14
  - **User Stories Needed (IDs/titles):** As a Line Manager/HR Admin, I want to review, approve, or reject attendance-related requests (corrections, overtime, permissions) and escalate unresolved ones automatically after deadlines.
  - **Inputs Needed from Other Sub‑Systems:** Time Management
  - **Downstream Sub‑Systems Depending on This Output:** Time Management / Notifications
  - **Key BRs (IDs):** BR-TM-01, BR-TM-15, BR-TM-20
  - **BR ID:** BR-TM-14
  - **BR:** Missed punches/late sign-ins must be handled via auto-flagging, notifications, or payroll blocking.
- [ ] **Permission Validation Rules:** Implement/support this requirement exactly as described in the source row.
  - **#:** 15
  - **User Stories Needed (IDs/titles):** As an HR Admin, I want to define limits for permission durations and ensure only approved permissions affect payroll.
  - **Inputs Needed from Other Sub‑Systems:** Time Management
  - **Downstream Sub‑Systems Depending on This Output:** Time Management / Payroll
  - **Key BRs (IDs):** BR-TM-18, BR-TM-16
  - **BR ID:** BR-TM-15
  - **BR:** Employees must be able to submit correction requests (reason + time) via ESS, routed to Line Manager for approval.
- [ ] **Vacation Package Integration:** Implement/support this requirement exactly as described in the source row.
  - **#:** 16
  - **User Stories Needed (IDs/titles):** As an HR Manager, I want employee vacation packages linked to their schedules so that time off is automatically reflected in attendance and planning.
  - **Inputs Needed from Other Sub‑Systems:** Leaves Module
  - **Downstream Sub‑Systems Depending on This Output:** Time Management
  - **Key BRs (IDs):** BR-TM-19
  - **BR ID:** BR-TM-16
  - **BR:** Permission policies must define types of Over/Short time (Early In, Late Out, Out of Hours, Total).
- [ ] **Holiday & Rest Day Configuration:** Implement/support this requirement exactly as described in the source row.
  - **#:** 17
  - **User Stories Needed (IDs/titles):** As a System Admin/HR Admin, I want to define national holidays, organizational holidays, and weekly rest days so that no shifts or attendance penalties are applied during those times.
  - **Inputs Needed from Other Sub‑Systems:** Leaves Module
  - **Downstream Sub‑Systems Depending on This Output:** Time Management (Penalty suppression)
  - **Key BRs (IDs):** BR-TM-19
  - **BR ID:** BR-TM-17
  - **BR:** Permissions must be tied to valid dates (contract start, financial calendar, probation date).
- [ ] **Escalation for Pending Requests Before Payroll Cut-Off:** Implement/support this requirement exactly as described in the source row.
  - **#:** 18
  - **User Stories Needed (IDs/titles):** As a System Admin/HR Admin, I want leave or time requests to escalate automatically if not reviewed before the monthly payroll cut-off date so that payroll processing is not delayed.
  - **Inputs Needed from Other Sub‑Systems:** Payroll, Time Management
  - **Downstream Sub‑Systems Depending on This Output:** Notifications
  - **Key BRs (IDs):** BR-TM-20
  - **BR ID:** BR-TM-18
  - **BR:** Over/Short time permissions can be Accepted or Rejected, impacting payroll and benefits.
- [ ] **Overtime & Exception Reports:** Implement/support this requirement exactly as described in the source row.
  - **#:** 19
  - **User Stories Needed (IDs/titles):** As an HR or Payroll Officer, I want to view and export overtime and exception attendance reports so that payroll and compliance checks are accurate.
  - **Inputs Needed from Other Sub‑Systems:** Time Management
  - **Downstream Sub‑Systems Depending on This Output:** Analytics / Payroll
  - **Key BRs (IDs):** BR-TM-21
  - **BR ID:** BR-TM-19
  - **BR:** Vacation packages, national holidays, organizational holidays, and weekly rest days must be linked to shift schedules.
- [ ] **Cross-Module Data Synchronization:** Implement/support this requirement exactly as described in the source row.
  - **#:** 20
  - **User Stories Needed (IDs/titles):** As an HR Manager, I want attendance and time management data synchronized with payroll and leave modules to maintain consistent records.
  - **Inputs Needed from Other Sub‑Systems:** Time Management
  - **Downstream Sub‑Systems Depending on This Output:** Payroll, Leaves
  - **Key BRs (IDs):** BR-TM-22
  - **BR ID:** BR-TM-20
  - **BR:** Unreviewed employee requests must auto-escalate after a defined time or before payroll cutoff.
- [ ] **BR-TM-21:** Implement/support this requirement exactly as described in the source row.
  - **BR:** HR and Line Managers must have access to attendance summaries, lateness logs, and overtime reports.
- [ ] **Flow:** Implement/support this requirement exactly as described in the source row.
  - **BR ID:** BR-TM-22
  - **BR:** All time management data must sync daily with payroll, benefits, and leave modules.
- [ ] **Defines and configures standard shift types (Normal, Split, Overnight, Rotational) and naming templates that will be used across the organization.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 1: Shift Configuration & Types
  - **Actor:** HR Manager / System Admin
  - **Supporting User Stories (US) and Rules (BR):** US 2
  - **output and data flow:** Shift templates are created and stored for use in scheduling; foundational data for later attendance tracking.
  - **BR-TM-23:** BR-TM-24
  - **Reports must be exportable in multiple formats (Excel, Access, Text).:** All edits/changes/cancellations must be timestamped and audit-tracked.
- [ ] **Assigns configured shifts to employees (individually, by department, or position). Updates shift statuses (Approved, Cancelled, Expired).:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 2: Shift Assignment Management
  - **Actor:** HR Admin / System Admin
  - **Supporting User Stories (US) and Rules (BR):** US 1
  - **output and data flow:** Employee schedules generated; valid shift assignments created for attendance validation.
  - **BR-TM-23:** BR-TM-25
  - **Reports must be exportable in multiple formats (Excel, Access, Text).:** The system must maintain continuous data backup with a retention policy.
- [ ] **Sets custom scheduling logic such as flexible hours, rotational work weeks, or compressed patterns (4-on/3-off).:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 3: Define Custom Scheduling Rules
  - **Actor:** HR Manager
  - **Supporting User Stories (US) and Rules (BR):** US 3
  - **output and data flow:** Scheduling flexibility applied; outputs feed into attendance validation logic.
- [ ] **Sends notifications when a shift assignment nears expiry, prompting renewal or reassignment.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 4: Shift Expiry Notification & Renewal
  - **Actor:** System / HR Admin
  - **Supporting User Stories (US) and Rules (BR):** US 4
  - **output and data flow:** Alerts generated for HR; expiring shifts either renewed or archived.
- [ ] **Clocks in/out using ID validating against assigned shifts and rest days.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 5: Employee Clock-In / Clock-Out
  - **Actor:** Employee
  - **Supporting User Stories (US) and Rules (BR):** US 5
  - **output and data flow:** Attendance records created and timestamped; data logged for validation.
- [ ] **Reviews and corrects attendance in case of missing or invalid punches.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 6: Manual Attendance Correction
  - **Actor:** Line Manager
  - **Supporting User Stories (US) and Rules (BR):** US 6
  - **output and data flow:** Corrected attendance record stored; audit log updated.
- [ ] **Enables or restricts multiple punches per day (e.g., first-in/last-out vs. multiple).:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 7: Flexible Punch Handling
  - **Actor:** System Admin / Employee
  - **Supporting User Stories (US) and Rules (BR):** US 7
  - **output and data flow:** Punch validation logic applied; affects attendance data calculations.
- [ ] **Flags missed punches and sends automated alerts to employees and managers for correction.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 8: Missed Punch Management & Alerts
  - **Actor:** Employee / Line Manager
  - **Supporting User Stories (US) and Rules (BR):** US 8
  - **output and data flow:** Notification records sent; pending corrections logged in system.
- [ ] **Configures overtime, short-time, and weekend work rules, including approval requirements.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 9: Overtime & Short Time Configuration
  - **Actor:** HR Manager
  - **Supporting User Stories (US) and Rules (BR):** US 10
  - **output and data flow:** Overtime policies defined; stored for payroll and approval workflow.
- [ ] **Sets lateness thresholds, grace periods, and automatic penalty triggers.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 10: Lateness & Penalty Rules Setup
  - **Actor:** HR Manager
  - **Supporting User Stories (US) and Rules (BR):** US 11
  - **output and data flow:** Lateness configurations active; real-time penalty calculations enabled.
- [ ] **flags repeated lateness for disciplinary tracking and escalation.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 11: Repeated Lateness Handling
  - **Actor:** HR Admin / Manager System
  - **Supporting User Stories (US) and Rules (BR):** US 12
  - **output and data flow:** Escalate after threshold reached. Disciplinary flags; performance reports updated.
- [ ] **Submits correction requests for missing or incorrect punches and tracks their approval status.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 12: Attendance Correction Requests
  - **Actor:** Employee
  - **Supporting User Stories (US) and Rules (BR):** US 13
  - **output and data flow:** Correction request generated; pending approval workflow initiated.
- [ ] **Reviews, approves, or rejects time-related requests (corrections, overtime, permissions). Escalates unreviewed ones automatically.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 13: Time Exception Approval Workflow
  - **Actor:** Line Manager / HR Admin
  - **Supporting User Stories (US) and Rules (BR):** US 14
  - **output and data flow:** Approved or rejected requests finalized; audit trail maintained.
- [ ] **Defines national holidays, organizational holidays, and weekly rest days to suppress penalties.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 14: Holiday & Rest Day Configuration
  - **Actor:** System Admin / HR Admin
  - **Supporting User Stories (US) and Rules (BR):** US 17
  - **output and data flow:** Holiday master list created; integrated into shift and attendance checks.
- [ ] **Links employee vacation entitlements to attendance schedules for automatic reflection of time off.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 15: Vacation Package Integration
  - **Actor:** HR Manager
  - **Supporting User Stories (US) and Rules (BR):** US 16
  - **output and data flow:** Attendance and leave data unified; leave deductions auto-calculated.
- [ ] **Syncs attendance, overtime, and penalty data with payroll and leave systems daily.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 16: Payroll Synchronization
  - **Actor:** System / HR Admin
  - **Supporting User Stories (US) and Rules (BR):** US 20, 9
  - **output and data flow:** Payroll system updated with validated time data.
- [ ] **Generates overtime, exception, and penalty reports for review and auditing.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 17: Reporting & Analytics Generation
  - **Actor:** HR Officer / Payroll Officer
  - **Supporting User Stories (US) and Rules (BR):** US 19
  - **output and data flow:** Exportable reports and analytics dashboards generated.
- [ ] **Automatically escalates any pending requests (corrections, permissions, approvals) before payroll finalization.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 18: Escalation Before Payroll Cut-Off
  - **Actor:** System / HR Admin
  - **Supporting User Stories (US) and Rules (BR):** US 18
  - **output and data flow:** Escalation alerts sent; ensures clean payroll closure.

## 3. Data & State Requirements

### Entities / Fields / Inputs Mentioned
- Employee Profile, Organizational Structure
- Time Management
- External Excel Sheet
- Organizational Structure
- Leaves Module
- Payroll, Time Management

### Outputs / Downstream Integrations / Data Flow
- Time Management
- Notifications
- Notifications, Payroll
- Payroll, Leaves
- Performance Management
- Time Management / Notifications
- Time Management / Payroll
- Time Management (Penalty suppression)
- Analytics / Payroll
- Shift templates are created and stored for use in scheduling; foundational data for later attendance tracking.
- Employee schedules generated; valid shift assignments created for attendance validation.
- Scheduling flexibility applied; outputs feed into attendance validation logic.
- Alerts generated for HR; expiring shifts either renewed or archived.
- Attendance records created and timestamped; data logged for validation.
- Corrected attendance record stored; audit log updated.
- Punch validation logic applied; affects attendance data calculations.
- Notification records sent; pending corrections logged in system.
- Overtime policies defined; stored for payroll and approval workflow.
- Lateness configurations active; real-time penalty calculations enabled.
- Escalate after threshold reached. Disciplinary flags; performance reports updated.
- Correction request generated; pending approval workflow initiated.
- Approved or rejected requests finalized; audit trail maintained.
- Holiday master list created; integrated into shift and attendance checks.
- Attendance and leave data unified; leave deductions auto-calculated.
- Payroll system updated with validated time data.
- Exportable reports and analytics dashboards generated.
- Escalation alerts sent; ensures clean payroll closure.

### IDs / Rules / Status Markers Detected
- BR, BR-TM-01, BR-TM-02, BR-TM-03, BR-TM-04, BR-TM-05, BR-TM-06, BR-TM-07, BR-TM-08, BR-TM-09, BR-TM-10, BR-TM-11, BR-TM-12, BR-TM-13, BR-TM-14, BR-TM-15, BR-TM-16, BR-TM-17, BR-TM-18, BR-TM-19, BR-TM-20, BR-TM-21, BR-TM-22, BR-TM-23, BR-TM-24, BR-TM-25, US

## 4. Technical & Non-Functional Requirements

### Constraints and Business Rules Extracted
- BR-TM-02, BR-TM-05, BR-TM-03, BR-TM-04
- BR-TM-01
- Roles for time management must be defined by the System Admin. Line Managers and HR approve or reject time management permissions.
- BR-TM-03, BR-TM-04
- BR-TM-02
- Shifts must be assigned per employee for a defined term and hold statuses (Approved, Cancelled, Entered, Expired, Postponed, Rejected, Submitted).
- BR-TM-04, BR-TM-10
- BR-TM-03
- The system must support multiple shift types (Normal, Split, Overnight, Mission, Rotational) with start and end dates.
- BR-TM-05
- BR-TM-04
- The system must support multiple shift names (Fixed Core Hours, Flex-Time, Rotational, Split, Custom Weekly Patterns, Overtime).
- BR-TM-06
- Shift schedules must be assignable by Department, Position, or Individual.
- BR-TM-06, BR-TM-24
- Time-in/out must be captured via Biometric, Web Login, Mobile App (GPS optional), or Manual Input (with audit trail).
- BR-TM-11
- BR-TM-07
- Attendance data must follow HR rounding rules (nearest interval, ceiling/floor, alignment, first in/last out).
- BR-TM-14
- BR-TM-08
- Overtime/Short Time must be calculated according to organizational policies (types, categories, implementation rules, calculation methods).
- BR-TM-22
- BR-TM-09
- Early/Lateness per shift must follow HR rules (grace period, penalty thresholds, escalation).
- BR-TM-10
- The system must restrict early/late clock-ins based on configured shifts and rules.
- The system must allow multiple punches per day, or alternatively use first in/last out.
- BR-TM-09, BR-TM-16
- BR-TM-12
- Clock-ins must be tagged with location, terminal ID, or device.
- BR-TM-15
- BR-TM-13
- Attendance devices must sync automatically once reconnected online.
- BR-TM-01, BR-TM-15, BR-TM-20
- Missed punches/late sign-ins must be handled via auto-flagging, notifications, or payroll blocking.
- BR-TM-18, BR-TM-16
- Employees must be able to submit correction requests (reason + time) via ESS, routed to Line Manager for approval.
- BR-TM-19
- BR-TM-16
- Permission policies must define types of Over/Short time (Early In, Late Out, Out of Hours, Total).
- BR-TM-17
- Permissions must be tied to valid dates (contract start, financial calendar, probation date).
- BR-TM-20
- BR-TM-18
- Over/Short time permissions can be Accepted or Rejected, impacting payroll and benefits.
- BR-TM-21
- Vacation packages, national holidays, organizational holidays, and weekly rest days must be linked to shift schedules.
- Unreviewed employee requests must auto-escalate after a defined time or before payroll cutoff.
- HR and Line Managers must have access to attendance summaries, lateness logs, and overtime reports.
- All time management data must sync daily with payroll, benefits, and leave modules.
- US 2
- BR-TM-24
- US 1
- BR-TM-25
- US 3
- US 4
- US 5
- US 6
- US 7
- US 8
- US 10
- US 11
- US 12
- US 13
- US 14
- US 17
- US 16
- US 20, 9
- US 19
- US 18

### UX / Edge Cases Explicitly or Strongly Implied by Source
- Approval/rejection paths must have clear status tracking and user feedback.
- Audit logs/history must persist changes, approvals, edits, and final records where mentioned.
- Escalation logic must handle pending approvals before cutoffs/deadlines where mentioned.
- Export/report generation must support the output formats or reporting flows stated in the source.
- Compliance/legal rules must be configurable and auditable where mentioned.

## 5. Implementation Sequence (Suggested Roadmap)
1. **Data Model & IDs:** Define database entities, status enums, rule IDs, and cross-module references for this module.
2. **Access Control:** Implement roles/permissions for every actor listed in the source rows.
3. **Core CRUD / Configuration:** Build create, view, update, delete/deactivate, or draft-management flows exactly where specified.
4. **Workflow & Approval:** Add approval, rejection, escalation, and notification paths listed in the requirements.
5. **Integration Layer:** Connect upstream inputs and downstream outputs listed in the source table.
6. **Reports / Audit / Compliance:** Implement reporting, audit logs, legal/business-rule checks, and exports where stated.
7. **QA Checklist Pass:** Test every checkbox item against its source row and confirm no unmapped IDs remain.

## 6. Ambiguities & Blockers
- This file is an HTML export of a spreadsheet, not a fully designed UI screen; UI layouts/components should not be invented beyond listed actions and fields.
- Some rows contain shorthand such as “N/A,” incomplete IDs, typos, or notes like “concept only”; these require stakeholder confirmation before implementation.

## 7. Complete Extracted Source Rows Appendix

| Row | Column A | Column B | Column C | Column D | Column E | Column F | Column G | Column H | Column I |
|---|---|---|---|---|---|---|---|---|---|
| 1 | # | Requirement Name | User Stories Needed (IDs/titles) | Inputs Needed from Other Sub‑Systems | Downstream Sub‑Systems Depending on This Output | Key BRs (IDs) |  | BR ID | BR |
| 2 | 1 | Shift Assignment Management | As a System Admin/HR Admin, I want to assign shifts to employees (individually, by department, or by position) and manage their statuses (Approved, Cancelled, Expired, etc.) so that work schedules are properly maintained and updated. | Employee Profile, Organizational Structure | Time Management | BR-TM-02, BR-TM-05, BR-TM-03, BR-TM-04 |  | BR-TM-01 | Roles for time management must be defined by the System Admin. Line Managers and HR approve or reject time management permissions. |
| 3 | 2 | Shift Configuration & Types | As an HR Manager/System Admin, I want to define and configure shift types (Normal, Split, Overnight, Rotational, etc.) and their corresponding names so that different work arrangements are supported consistently. |  | Time Management | BR-TM-03, BR-TM-04 |  | BR-TM-02 | Shifts must be assigned per employee for a defined term and hold statuses (Approved, Cancelled, Entered, Expired, Postponed, Rejected, Submitted). |
| 4 | 3 | Custom Scheduling Rules | As an HR Manager, I want to define flexible and custom scheduling rules (e.g., flex-in/flex-out hours, custom weekly patterns like 4 days on/3 off) so that the organization can accommodate diverse work styles. |  | Time Management | BR-TM-04, BR-TM-10 |  | BR-TM-03 | The system must support multiple shift types (Normal, Split, Overnight, Mission, Rotational) with start and end dates. |
| 5 | 4 | Shift Expiry Notifications | As an HR Admin, I want to be notified when a shift assignment is nearing expiry so that schedules can be renewed or reassigned. | Time Management | Notifications | BR-TM-05 |  | BR-TM-04 | The system must support multiple shift names (Fixed Core Hours, Flex-Time, Rotational, Split, Custom Weekly Patterns, Overtime). |
| 6 | 5 | Clock-In/Out | As an Employee, I want to clock in/out using ID | External Excel Sheet | Time Management | BR-TM-06 |  | BR-TM-05 | Shift schedules must be assignable by Department, Position, or Individual. |
| 7 | 6 | Manual Attendance Correction | As a Line Manager, I want to record or correct attendance manually so that missing punches can be updated accurately. | Organizational Structure | Time Management | BR-TM-06, BR-TM-24 |  | BR-TM-06 | Time-in/out must be captured via Biometric, Web Login, Mobile App (GPS optional), or Manual Input (with audit trail). |
| 8 | 7 | Flexible Punch Handling | As an Employee/System Admin, I want to support multiple clock-ins/outs per day or restrict to first-in/last-out, so that the system adapts to different work styles. | Time Management | Time Management | BR-TM-11 |  | BR-TM-07 | Attendance data must follow HR rounding rules (nearest interval, ceiling/floor, alignment, first in/last out). |
| 9 | 8 | Missed Punch Management | As an Employee/Line Manager/Payroll Officer, I want the system to flag missed punches and send alerts | Time Management | Notifications, Payroll | BR-TM-14 |  | BR-TM-08 | Overtime/Short Time must be calculated according to organizational policies (types, categories, implementation rules, calculation methods). |
| 10 | 9 | Attendance-to-Payroll Sync | As an HR Admin, I want attendance records to sync daily with payroll and leave systems so that data remains consistent. | Time Management | Payroll, Leaves | BR-TM-22 |  | BR-TM-09 | Early/Lateness per shift must follow HR rules (grace period, penalty thresholds, escalation). |
| 11 | 10 | Overtime & Short Time Configuration | As an HR Manager, I want to configure overtime and short-time rules (including weekend, holiday, and pre-approval types) so that attendance and payroll comply with policies. |  | Time Management | BR-TM-08 |  | BR-TM-10 | The system must restrict early/late clock-ins based on configured shifts and rules. |
| 12 | 11 | Lateness & Penalty Rules | As an HR Manager, I want to set grace periods, lateness thresholds, and automatic deductions so that penalties are applied fairly and consistently. |  | Time Management | BR-TM-09 |  | BR-TM-11 | The system must allow multiple punches per day, or alternatively use first in/last out. |
| 13 | 12 | Repeated Lateness Handling | As an HR Admin/Manager, I want the system to flag repeated lateness for disciplinary tracking so that repeated offenders can be identified. | Time Management | Performance Management | BR-TM-09, BR-TM-16 |  | BR-TM-12 | Clock-ins must be tagged with location, terminal ID, or device. |
| 14 | 13 | Attendance Correction Requests | As an Employee, I want to submit correction requests for missing or incorrect punches and track their approval status. | Time Management | Time Management | BR-TM-15 |  | BR-TM-13 | Attendance devices must sync automatically once reconnected online. |
| 15 | 14 | Time Exception Approval Workflow | As a Line Manager/HR Admin, I want to review, approve, or reject attendance-related requests (corrections, overtime, permissions) and escalate unresolved ones automatically after deadlines. | Time Management | Time Management / Notifications | BR-TM-01, BR-TM-15, BR-TM-20 |  | BR-TM-14 | Missed punches/late sign-ins must be handled via auto-flagging, notifications, or payroll blocking. |
| 16 | 15 | Permission Validation Rules | As an HR Admin, I want to define limits for permission durations and ensure only approved permissions affect payroll. | Time Management | Time Management / Payroll | BR-TM-18, BR-TM-16 |  | BR-TM-15 | Employees must be able to submit correction requests (reason + time) via ESS, routed to Line Manager for approval. |
| 17 | 16 | Vacation Package Integration | As an HR Manager, I want employee vacation packages linked to their schedules so that time off is automatically reflected in attendance and planning. | Leaves Module | Time Management | BR-TM-19 |  | BR-TM-16 | Permission policies must define types of Over/Short time (Early In, Late Out, Out of Hours, Total). |
| 18 | 17 | Holiday & Rest Day Configuration | As a System Admin/HR Admin, I want to define national holidays, organizational holidays, and weekly rest days so that no shifts or attendance penalties are applied during those times. | Leaves Module | Time Management (Penalty suppression) | BR-TM-19 |  | BR-TM-17 | Permissions must be tied to valid dates (contract start, financial calendar, probation date). |
| 19 | 18 | Escalation for Pending Requests Before Payroll Cut-Off | As a System Admin/HR Admin, I want leave or time requests to escalate automatically if not reviewed before the monthly payroll cut-off date so that payroll processing is not delayed. | Payroll, Time Management | Notifications | BR-TM-20 |  | BR-TM-18 | Over/Short time permissions can be Accepted or Rejected, impacting payroll and benefits. |
| 20 | 19 | Overtime & Exception Reports | As an HR or Payroll Officer, I want to view and export overtime and exception attendance reports so that payroll and compliance checks are accurate. | Time Management | Analytics / Payroll | BR-TM-21 |  | BR-TM-19 | Vacation packages, national holidays, organizational holidays, and weekly rest days must be linked to shift schedules. |
| 21 | 20 | Cross-Module Data Synchronization | As an HR Manager, I want attendance and time management data synchronized with payroll and leave modules to maintain consistent records. | Time Management | Payroll, Leaves | BR-TM-22 |  | BR-TM-20 | Unreviewed employee requests must auto-escalate after a defined time or before payroll cutoff. |
| 22 |  |  |  |  |  |  |  | BR-TM-21 | HR and Line Managers must have access to attendance summaries, lateness logs, and overtime reports. |
| 23 | Flow |  |  |  |  |  |  | BR-TM-22 | All time management data must sync daily with payroll, benefits, and leave modules. |
| 24 | Step | Actor | Action / Process | Supporting User Stories (US) and Rules (BR) | output and data flow |  |  | BR-TM-23 | Reports must be exportable in multiple formats (Excel, Access, Text). |
| 25 | 1: Shift Configuration & Types | HR Manager / System Admin | Defines and configures standard shift types (Normal, Split, Overnight, Rotational) and naming templates that will be used across the organization. | US 2 | Shift templates are created and stored for use in scheduling; foundational data for later attendance tracking. |  |  | BR-TM-24 | All edits/changes/cancellations must be timestamped and audit-tracked. |
| 26 | 2: Shift Assignment Management | HR Admin / System Admin | Assigns configured shifts to employees (individually, by department, or position). Updates shift statuses (Approved, Cancelled, Expired). | US 1 | Employee schedules generated; valid shift assignments created for attendance validation. |  |  | BR-TM-25 | The system must maintain continuous data backup with a retention policy. |
| 27 | 3: Define Custom Scheduling Rules | HR Manager | Sets custom scheduling logic such as flexible hours, rotational work weeks, or compressed patterns (4-on/3-off). | US 3 | Scheduling flexibility applied; outputs feed into attendance validation logic. |  |  |  |  |
| 28 | 4: Shift Expiry Notification & Renewal | System / HR Admin | Sends notifications when a shift assignment nears expiry, prompting renewal or reassignment. | US 4 | Alerts generated for HR; expiring shifts either renewed or archived. |  |  |  |  |
| 29 | 5: Employee Clock-In / Clock-Out | Employee | Clocks in/out using ID validating against assigned shifts and rest days. | US 5 | Attendance records created and timestamped; data logged for validation. |  |  |  |  |
| 30 | 6: Manual Attendance Correction | Line Manager | Reviews and corrects attendance in case of missing or invalid punches. | US 6 | Corrected attendance record stored; audit log updated. |  |  |  |  |
| 31 | 7: Flexible Punch Handling | System Admin / Employee | Enables or restricts multiple punches per day (e.g., first-in/last-out vs. multiple). | US 7 | Punch validation logic applied; affects attendance data calculations. |  |  |  |  |
| 32 | 8: Missed Punch Management & Alerts | Employee / Line Manager | Flags missed punches and sends automated alerts to employees and managers for correction. | US 8 | Notification records sent; pending corrections logged in system. |  |  |  |  |
| 33 | 9: Overtime & Short Time Configuration | HR Manager | Configures overtime, short-time, and weekend work rules, including approval requirements. | US 10 | Overtime policies defined; stored for payroll and approval workflow. |  |  |  |  |
| 34 | 10: Lateness & Penalty Rules Setup | HR Manager | Sets lateness thresholds, grace periods, and automatic penalty triggers. | US 11 | Lateness configurations active; real-time penalty calculations enabled. |  |  |  |  |
| 35 | 11: Repeated Lateness Handling | HR Admin / Manager System | flags repeated lateness for disciplinary tracking and escalation. | US 12 | Escalate after threshold reached. Disciplinary flags; performance reports updated. |  |  |  |  |
| 36 | 12: Attendance Correction Requests | Employee | Submits correction requests for missing or incorrect punches and tracks their approval status. | US 13 | Correction request generated; pending approval workflow initiated. |  |  |  |  |
| 37 | 13: Time Exception Approval Workflow | Line Manager / HR Admin | Reviews, approves, or rejects time-related requests (corrections, overtime, permissions). Escalates unreviewed ones automatically. | US 14 | Approved or rejected requests finalized; audit trail maintained. |  |  |  |  |
| 38 | 14: Holiday & Rest Day Configuration | System Admin / HR Admin | Defines national holidays, organizational holidays, and weekly rest days to suppress penalties. | US 17 | Holiday master list created; integrated into shift and attendance checks. |  |  |  |  |
| 39 | 15: Vacation Package Integration | HR Manager | Links employee vacation entitlements to attendance schedules for automatic reflection of time off. | US 16 | Attendance and leave data unified; leave deductions auto-calculated. |  |  |  |  |
| 40 | 16: Payroll Synchronization | System / HR Admin | Syncs attendance, overtime, and penalty data with payroll and leave systems daily. | US 20, 9 | Payroll system updated with validated time data. |  |  |  |  |
| 41 | 17: Reporting & Analytics Generation | HR Officer / Payroll Officer | Generates overtime, exception, and penalty reports for review and auditing. | US 19 | Exportable reports and analytics dashboards generated. |  |  |  |  |
| 42 | 18: Escalation Before Payroll Cut-Off | System / HR Admin | Automatically escalates any pending requests (corrections, permissions, approvals) before payroll finalization. | US 18 | Escalation alerts sent; ensures clean payroll closure. |  |  |  |  |