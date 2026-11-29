# Project Checklist — Organization Structure

> Generated from the uploaded HTML/spreadsheet export. CSS, boilerplate, and visual styling were ignored; table content was preserved as implementation requirements.

## 1. Project Overview & Scope
- **Core Objective:** Maintain departments, positions, reporting lines, structural changes, vacant positions, pay-grade linkage, and hierarchy synchronization across HR modules.
- **Target Audience/User Roles:** Employee, Manager, System, System Admin
- **Source Coverage:** 11 non-empty extracted table rows; 8 actionable requirement/action rows converted into checklist items.

## 2. Functional Requirements Checklist

### General Requirements
- [ ] **Structure Creation & Update:** Implement/support this requirement exactly as described in the source row.
  - **User Stories Needed (IDs/titles):** REQ-OSM-01: As a System Admin, I want to define and create departments, and positions.
  - **Inputs Needed from Other Sub‑Systems:** Payroll/Benefits (To define and validate Pay Grades/Pay Scales for positions). Employee Profile (EP) (For linking positions to the Employee No./Person who fills them).
  - **Downstream Sub‑Systems Depending on This Output:** Employee Profile (EP) (Receives structural changes like position/reporting line updates). Payroll & Benefits (Receives Cost Center and Wage Type linkage for calculation).
  - **Key BRs (IDs):** BR 5 (Unique ID for entities). BR 10 (Position must have Job Key, Pay Grade, Dept ID). BR 30 (Creation requires Cost Center and Reporting Manager).
- [ ] **Structure Creation & Update:** Implement/support this requirement exactly as described in the source row.
  - **User Stories Needed (IDs/titles):** REQ-OSM-02: As a System Admin, I want to update existing departments, and positions.
  - **Inputs Needed from Other Sub‑Systems:** Payroll/Benefits (To define and validate Pay Grades/Pay Scales for positions). Employee Profile (EP) (For linking positions to the Employee No./Person who fills them).
  - **Downstream Sub‑Systems Depending on This Output:** Employee Profile (EP) (Receives structural changes like position/reporting line updates). Payroll & Benefits (Receives Cost Center and Wage Type linkage for calculation).
  - **Key BRs (IDs):** BR 5 (Unique ID for entities). BR 10 (Position must have Job Key, Pay Grade, Dept ID). BR 30 (Creation requires Cost Center and Reporting Manager).
- [ ] **None (Uses internal OS approval data):** Implement/support this requirement exactly as described in the source row.
  - **Structure Deactivation:** Hierarchy Change Notification
  - **REQ-OSM-05: As a System Admin, I want to deactivate or remove obsolete roles or positions, so that the organizational structure stays clean and up-to-date.:** REQ-OSM-11: As a System Admin, I want the system to notify managers and relevant stakeholders when a structural change occurs or is approved according to hierarchy.
  - **BR 12 (Positions cannot be deleted if historical employee assignments exist; they can only be delimited). BR 16 (Position status includes Frozen/Inactive). BR 37 (Historical records must be preserved using delimiting).:** BR 22 (Changes must retain version history and audit logs with timestamp and user ID).
- [ ] **Employee Profile (EP) (Provides the individual's data—the "Person" who fills the position—to display alongside the position).:** Implement/support this requirement exactly as described in the source row.
  - **Structure Deactivation:** Structure Access & Visibility
  - **REQ-OSM-05: As a System Admin, I want to deactivate or remove obsolete roles or positions, so that the organizational structure stays clean and up-to-date.:** REQ-SANV-01: As an Employee, I want to view the organizational hierarchy. REQ-SANV-02: As a Manager, I want to view my team’s structure and reporting lines.
  - **BR 12 (Positions cannot be deleted if historical employee assignments exist; they can only be delimited). BR 16 (Position status includes Frozen/Inactive). BR 37 (Historical records must be preserved using delimiting).:** BR 24 (Organizational structure must be viewable as a graphical chart). BR 41 (Access must be role-based, where Direct Managers see their team only and Employees see their own structure).
- [ ] **Employee Profile (EP) data, as changes to reporting line or position updates sometimes originate from profile updates or require fetching current employee details Organizational Structure (OS) current position details and reporting lines, which the manager intends to modify:** Implement/support this requirement exactly as described in the source row.
  - **Structure Deactivation:** Receive a Request for a new Position in the Department
  - **REQ-OSM-05: As a System Admin, I want to deactivate or remove obsolete roles or positions, so that the organizational structure stays clean and up-to-date.:** REQ-OSM-03: As a Manager, I want to submit requests for changes to the team assignments, so that team structures reflect actual work relationships REQ-OSM-04: As a System Admin, I want to review and approve manager requests for changes, so that modifications to the hierarchy are controlled and consistent
  - **Recruitment (Vacant/Frozen positions flagged for posting status). Offboarding (Position is delimited upon exit).:** Organizational Structure (OS): The request is saved in the pending approval queue, triggering. Notifications (N): An alert is sent to the System Admin (or relevant approver) that a "Change request submitted
  - **BR 12 (Positions cannot be deleted if historical employee assignments exist; they can only be delimited). BR 16 (Position status includes Frozen/Inactive). BR 37 (Historical records must be preserved using delimiting).:** BR 36: All changes must be made via workflow approval REQ-OSM-09: The process enforces validation rules to prevent circular reporting lines, duplicate positions, or mismatched department assignments
- [ ] **1: Define and Create Department or Position (Structural Request):** Implement/support this requirement exactly as described in the source row.
  - **Actor:** System Admin
  - **Action/Process:** Defines and creates the organizational entities (department, position) to structurally accommodate the new role within the hierarchy.
  - **Supporting User Stories (US) and Rules (BR):** REQ-OSM-01; BR 10 (Position must have Position ID, Pay Grade, Dept ID);
  - **Outputs & Data Flow:** Vacant Position created in Organizational Structure (OS). Position automatically flagged as vacant for recruitment.
- [ ] **2.Edit a Position:** Implement/support this requirement exactly as described in the source row.
  - **Actor:** System Admin
  - **Action/Process:** Direct Update/Maintenance: The System Admin can directly update existing departments and positions. The System Admin can also receive a notification from a Head of Department requesting a change.
  - **Supporting User Stories (US) and Rules (BR):** REQ-OSM-02: As a System Admin, I want to update existing departments, and positions.
  - **Outputs & Data Flow:** System Synchronization: Approved structural changes are immediately applied to the hierarchy in Organizational Structure (OS).
- [ ] **3. Deactivate A Position:** Implement/support this requirement exactly as described in the source row.
  - **Actor:** System Admin
  - **Action/Process:** The System Admin may also deactivate or remove obsolete positions (REQ-OSM-05), although positions with historical assignments can only be "delimited" rather than deleted outright (BR 12, BR 37)
  - **Supporting User Stories (US) and Rules (BR):** REQ-OSM-05, (BR 12, BR 37)
  - **Outputs & Data Flow:** System Synchronization: Approved structural changes are immediately applied to the hierarchy in Organizational Structure (OS).

## 3. Data & State Requirements

### Entities / Fields / Inputs Mentioned
- Payroll/Benefits (To define and validate Pay Grades/Pay Scales for positions). Employee Profile (EP) (For linking positions to the Employee No./Person who fills them).

### Outputs / Downstream Integrations / Data Flow
- Employee Profile (EP) (Receives structural changes like position/reporting line updates). Payroll & Benefits (Receives Cost Center and Wage Type linkage for calculation).
- Vacant Position created in Organizational Structure (OS). Position automatically flagged as vacant for recruitment.
- System Synchronization: Approved structural changes are immediately applied to the hierarchy in Organizational Structure (OS).

### IDs / Rules / Status Markers Detected
- BR, REQ-OSM-01, REQ-OSM-02, REQ-OSM-03, REQ-OSM-04, REQ-OSM-05, REQ-OSM-09, REQ-OSM-11, REQ-SANV-01, REQ-SANV-02, US

## 4. Technical & Non-Functional Requirements

### Constraints and Business Rules Extracted
- BR 5 (Unique ID for entities). BR 10 (Position must have Job Key, Pay Grade, Dept ID). BR 30 (Creation requires Cost Center and Reporting Manager).
- BR 22 (Changes must retain version history and audit logs with timestamp and user ID).
- BR 24 (Organizational structure must be viewable as a graphical chart). BR 41 (Access must be role-based, where Direct Managers see their team only and Employees see their own structure).
- BR 36: All changes must be made via workflow approval REQ-OSM-09: The process enforces validation rules to prevent circular reporting lines, duplicate positions, or mismatched department assignments
- REQ-OSM-01; BR 10 (Position must have Position ID, Pay Grade, Dept ID);
- REQ-OSM-02: As a System Admin, I want to update existing departments, and positions.
- REQ-OSM-05, (BR 12, BR 37)

### UX / Edge Cases Explicitly or Strongly Implied by Source
- Approval/rejection paths must have clear status tracking and user feedback.
- Notification triggers must be implemented where rows mention alerts, reminders, or downstream Notifications.
- Role-based access must restrict what each actor can view or modify.
- Audit logs/history must persist changes, approvals, edits, and final records where mentioned.
- Status changes such as inactive/suspended/terminated must block or alter downstream processes where stated.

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

| Row | Column A | Column B | Column C | Column D | Column E |
|---|---|---|---|---|---|
| 1 | Requirement Name | User Stories Needed (IDs/titles) | Inputs Needed from Other Sub‑Systems | Downstream Sub‑Systems Depending on This Output | Key BRs (IDs) |
| 2 | Structure Creation & Update | REQ-OSM-01: As a System Admin, I want to define and create departments, and positions. | Payroll/Benefits (To define and validate Pay Grades/Pay Scales for positions). Employee Profile (EP) (For linking positions to the Employee No./Person who fills them). | Employee Profile (EP) (Receives structural changes like position/reporting line updates). Payroll & Benefits (Receives Cost Center and Wage Type linkage for calculation). | BR 5 (Unique ID for entities). BR 10 (Position must have Job Key, Pay Grade, Dept ID). BR 30 (Creation requires Cost Center and Reporting Manager). |
| 3 | Structure Creation & Update | REQ-OSM-02: As a System Admin, I want to update existing departments, and positions. | Payroll/Benefits (To define and validate Pay Grades/Pay Scales for positions). Employee Profile (EP) (For linking positions to the Employee No./Person who fills them). | Employee Profile (EP) (Receives structural changes like position/reporting line updates). Payroll & Benefits (Receives Cost Center and Wage Type linkage for calculation). | BR 5 (Unique ID for entities). BR 10 (Position must have Job Key, Pay Grade, Dept ID). BR 30 (Creation requires Cost Center and Reporting Manager). |
| 4 | Structure Deactivation | REQ-OSM-05: As a System Admin, I want to deactivate or remove obsolete roles or positions, so that the organizational structure stays clean and up-to-date. | None (Action is on internal OS data) | Recruitment (Vacant/Frozen positions flagged for posting status). Offboarding (Position is delimited upon exit). | BR 12 (Positions cannot be deleted if historical employee assignments exist; they can only be delimited). BR 16 (Position status includes Frozen/Inactive). BR 37 (Historical records must be preserved using delimiting). |
| 5 | Hierarchy Change Notification | REQ-OSM-11: As a System Admin, I want the system to notify managers and relevant stakeholders when a structural change occurs or is approved according to hierarchy. | None (Uses internal OS approval data) |  | BR 22 (Changes must retain version history and audit logs with timestamp and user ID). |
| 6 | Structure Access & Visibility | REQ-SANV-01: As an Employee, I want to view the organizational hierarchy. REQ-SANV-02: As a Manager, I want to view my team’s structure and reporting lines. | Employee Profile (EP) (Provides the individual's data—the "Person" who fills the position—to display alongside the position). |  | BR 24 (Organizational structure must be viewable as a graphical chart). BR 41 (Access must be role-based, where Direct Managers see their team only and Employees see their own structure). |
| 7 | Receive a Request for a new Position in the Department | REQ-OSM-03: As a Manager, I want to submit requests for changes to the team assignments, so that team structures reflect actual work relationships REQ-OSM-04: As a System Admin, I want to review and approve manager requests for changes, so that modifications to the hierarchy are controlled and consistent | Employee Profile (EP) data, as changes to reporting line or position updates sometimes originate from profile updates or require fetching current employee details Organizational Structure (OS) current position details and reporting lines, which the manager intends to modify | Organizational Structure (OS): The request is saved in the pending approval queue, triggering. Notifications (N): An alert is sent to the System Admin (or relevant approver) that a "Change request submitted | BR 36: All changes must be made via workflow approval REQ-OSM-09: The process enforces validation rules to prevent circular reporting lines, duplicate positions, or mismatched department assignments |
| 8 | Action | Actor | Action/Process | Supporting User Stories (US) and Rules (BR) | Outputs & Data Flow |
| 9 | 1: Define and Create Department or Position (Structural Request) | System Admin | Defines and creates the organizational entities (department, position) to structurally accommodate the new role within the hierarchy. | REQ-OSM-01; BR 10 (Position must have Position ID, Pay Grade, Dept ID); | Vacant Position created in Organizational Structure (OS). Position automatically flagged as vacant for recruitment. |
| 10 | 2.Edit a Position | System Admin | Direct Update/Maintenance: The System Admin can directly update existing departments and positions. The System Admin can also receive a notification from a Head of Department requesting a change. | REQ-OSM-02: As a System Admin, I want to update existing departments, and positions. | System Synchronization: Approved structural changes are immediately applied to the hierarchy in Organizational Structure (OS). |
| 11 | 3. Deactivate A Position | System Admin | The System Admin may also deactivate or remove obsolete positions (REQ-OSM-05), although positions with historical assignments can only be "delimited" rather than deleted outright (BR 12, BR 37) | REQ-OSM-05, (BR 12, BR 37) | System Synchronization: Approved structural changes are immediately applied to the hierarchy in Organizational Structure (OS). |