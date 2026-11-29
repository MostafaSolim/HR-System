# Project Checklist — Performance

> Generated from the uploaded HTML/spreadsheet export. CSS, boilerplate, and visual styling were ignored; table content was preserved as implementation requirements.

## 1. Project Overview & Scope
- **Core Objective:** Configure appraisal templates/cycles, assign review forms, collect evaluations, publish ratings, handle objections, and archive appraisal history.
- **Target Audience/User Roles:** Department Manager, Employee, Employee or HR Employee, HR Employee, HR Manager, Line Manager, Line manager, Manager, System
- **Source Coverage:** 23 non-empty extracted table rows; 7 actionable requirement/action rows converted into checklist items.

## 2. Functional Requirements Checklist

### General Requirements
- [ ] **Performance Management Sub-System Flow:** Implement/support this requirement exactly as described in the source row.
- [ ] **Configures the standardized appraisal template, defining the rating scales, name, type, and assigning it to organizational units/departments.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 1: Template Definition
  - **Actor:** HR Manager
  - **Supporting User Stories (US) and Rules (BR):** US: REQ-PP-01: Configure standardized appraisal templates and rating scales.
  - **Outputs & Data Flow:** Standardized templates are created and saved for re-use.
- [ ] **Defines and schedules the appraisal cycle (Name, Start Date, End Date) and subsequently assigns appraisal forms and templates to the relevant employees and managers (e.g., Line Manager) in bulk for efficiency.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 2: Cycle Creation & Setup
  - **Actor:** HR Employee / HR Manager
  - **Supporting User Stories (US) and Rules (BR):** US: REQ-PP-02: Define and schedule appraisal cycles (used for defining dates/scope).<br>US: REQ-PP-05: Assign appraisal forms and templates to employees and managers in bulk.<br>Input: Organizational Structure (OS) is needed for reviewer chain/reporting lines.
  - **Outputs & Data Flow:** Cycle and template assignments are generated; notifications are sent to the assigned managers.
- [ ] **Views the assigned appraisal forms (REQ-PP-13) and accesses the system to complete structured appraisal ratings for their direct reports. The manager adds comments, examples, and development recommendations to provide contextual feedback (REQ-AE-04).:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 3: Manager Evaluation
  - **Actor:** Line Manager aka Head of Department
  - **Supporting User Stories (US) and Rules (BR):** US: REQ-AE-03: Access and complete structured appraisal ratings for my direct reports.<br>US: REQ-AE-04: Add comments, examples and development recommendations.<br>Input: Time Management (TM) data (attendance and punctuality) may inform ratings.
  - **Outputs & Data Flow:** Manager ratings and scores are recorded in the Performance Management (PM) module.
- [ ] **Employee views the final ratings, feedback, and development notes (REQ-OD-01). The system automatically saves the appraisal details (date, method, rating scale, and score) onto the employee's permanent profile data.:** Implement/support this requirement exactly as described in the source row.
  - **4: HR Monitoring & Publication:** 5: Employee Receipt & Profile Update
  - **HR Employee / HR Manager:** Employee
  - **US: REQ-AE-10: Consolidated dashboard that tracks appraisal completion.<br>US: REQ-AE-06: Monitor appraisal progress and send reminders.:** US: REQ-OD-01: View final ratings, feedback, and development notes.<br>BR 6: Employee Appraisals are saved on the profile, where information like appraisal date, method, rating scale and score are recorded.
  - **Finalized appraisal record is created; employee receives notification (N-022).:** Final score/rating is recorded in the Employee Profile (EP) module.
- [ ] **Final rating (original or changed) is officially logged in the PM module, updating the EP module accordingly.:** Implement/support this requirement exactly as described in the source row.
  - **6: Objection Window (Decision Point):** 7: HR Manager Dispute Resolution
  - **Employee:** HR Manager
  - **The employee may use the 7-day window to flag or raise a concern about the rating (REQ-AE-07) to record a dispute.:** The HR Manager resolves the dispute (REQ-OD-07).<br> A) Deny Objection: The original rating is finalized and locked on the profile.<br>B) Approve & Change: The rating is adjusted, and the new score is reflected on the profile.
  - **US: REQ-AE-07: Flag or raise a concern about a rating during the cycle.<br>BR 31: Employees have the right to file a formal appeal within a pre-set time window after receiving an appraisal’s outcome.:** US: REQ-OD-07: Resolve disputes between employees and managers about ratings.<br>BR 32: Appeals must be reviewed by HR... and outcomes must be logged in the system.
- [ ] **Final historical record saved and archived.:** Implement/support this requirement exactly as described in the source row.
  - **6: Objection Window (Decision Point):** End: Final Log
  - **Employee:** System
  - **The employee may use the 7-day window to flag or raise a concern about the rating (REQ-AE-07) to record a dispute.:** Finalized appraisal record is archived and made available for historical trend analysis and outcome reports.
  - **US: REQ-AE-07: Flag or raise a concern about a rating during the cycle.<br>BR 31: Employees have the right to file a formal appeal within a pre-set time window after receiving an appraisal’s outcome.:** US: REQ-OD-08: Access past appraisal history and multi-cycle trend views.<br>US: REQ-OD-06: Generate and export outcome reports.

## 3. Data & State Requirements

### Entities / Fields / Inputs Mentioned
- No explicit upstream data inputs were listed beyond the requirement/action rows.

### Outputs / Downstream Integrations / Data Flow
- Standardized templates are created and saved for re-use.
- Cycle and template assignments are generated; notifications are sent to the assigned managers.
- Manager ratings and scores are recorded in the Performance Management (PM) module.

### IDs / Rules / Status Markers Detected
- BR, REQ-AE-03, REQ-AE-04, REQ-AE-06, REQ-AE-07, REQ-AE-10, REQ-OD-01, REQ-OD-06, REQ-OD-07, REQ-OD-08, REQ-PP-01, REQ-PP-02, REQ-PP-05, REQ-PP-13, TM, US

## 4. Technical & Non-Functional Requirements

### Constraints and Business Rules Extracted
- US: REQ-PP-01: Configure standardized appraisal templates and rating scales.
- US: REQ-PP-02: Define and schedule appraisal cycles (used for defining dates/scope).<br>US: REQ-PP-05: Assign appraisal forms and templates to employees and managers in bulk.<br>Input: Organizational Structure (OS) is needed for reviewer chain/reporting lines.
- US: REQ-AE-03: Access and complete structured appraisal ratings for my direct reports.<br>US: REQ-AE-04: Add comments, examples and development recommendations.<br>Input: Time Management (TM) data (attendance and punctuality) may inform ratings.
- US: REQ-OD-01: View final ratings, feedback, and development notes.<br>BR 6: Employee Appraisals are saved on the profile, where information like appraisal date, method, rating scale and score are recorded.
- US: REQ-OD-07: Resolve disputes between employees and managers about ratings.<br>BR 32: Appeals must be reviewed by HR... and outcomes must be logged in the system.
- US: REQ-OD-08: Access past appraisal history and multi-cycle trend views.<br>US: REQ-OD-06: Generate and export outcome reports.

### UX / Edge Cases Explicitly or Strongly Implied by Source
- Export/report generation must support the output formats or reporting flows stated in the source.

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
| 2 | Step 1: Template Definition (HR Manager) | REQ-PP-01: As an HR Manager, I want to configure standardized appraisal templates and rating scales so that evaluations are consistent and fair. |  |  | BR 14, 20 |
| 3 | Step 2: Cycle Creation (HR Employee) | REQ-PP-02: As an HR Manager, I want to define and schedule appraisal cycles (annual, semi-annual, probationary) so that the process runs automatically and on time. | Employee Profile (EP) (Probation dates, contract start/end dates for assignment); Organizational Structure (OS) (Job classifications and grade levels) | Notifications (System triggers alerts for cycle dates) | BR 1, 10, 11 |
| 4 | Step 3A: Assignment & Manager Access (HR Employee & Line Manager) | REQ-PP-05: As an HR Employee, I want to assign appraisal forms and templates to employees and managers in bulk so that setup is efficient. | Employee Profile (EP) (Employee list, Status); Organizational Structure (OS) (Reviewer chain, reporting lines) | Notifications (Assignment alerts) | BR 22, 37(a) |
| 5 | Step 3A: Assignment & Manager Access (HR Employee & Line Manager) | REQ-PP-13: As a Line manager, I want to be able to view assigned appraisal forms to be able to effectively put goals that match it. | Performance Management (PM) (Assigned appraisal forms) |  | BR 41(d) |
| 6 | Step 3B: Manager Fills Form | REQ-AE-03: As a Line Manager, I want to access and complete structured appraisal ratings for my direct reports so performance is evaluated consistently. | Time Management (TM) (Attendance and punctuality data) | PM (Manager ratings and scores) | BR 7(a), 8, 14, 21 |
| 7 | Step 3B: Manager Fills Form | REQ-AE-04: As a Line Manager, I want to add comments, examples and development recommendations to each rating so feedback is contextual and actionable. |  |  | BR 26, 33(d) |
| 8 | Step 4: HR Monitors Progress & Publishes | REQ-AE-10: As an HR Manager, I want a consolidated dashboard that tracks appraisal completion across departments and teams so I can quickly spot and act on department-level progress gaps. | Organizational Structure (OS) (Departmental grouping) |  | BR 11, 46 |
| 9 | Step 4: HR Monitors Progress & Publishes | REQ-AE-06: As an HR Employee, I want to monitor appraisal progress and send reminders for pending forms so the cycle completes on time. |  | Notifications (Reminder alerts) | BR 23, 36(b) |
| 10 | Step 5: Employee Receives Rating & Profile Update | REQ-OD-01: As an Employee, I want to view final ratings, feedback, and development notes so I understand my performance and next steps. | Performance Management (PM) (Finalized appraisal record) |  | BR 6, 27(a), 28 |
| 11 | Step 5: Employee Receives Rating & Profile Update | (Supporting Rule for profile update: Employee Appraisals are saved on the profile, where information like appraisal date, method, rating scale and score are recorded.) | PM (Finalized appraisal record) | Employee Profile (EP) (Record final score/rating) | BR 6 |
| 12 | Step 6: Employee Objects | REQ-AE-07: As an Employee or HR Employee, I want to flag or raise a concern about a rating during the cycle so disputes can be recorded and handled timely. |  | PM (Dispute log) | BR 31, 32 |
| 13 | Step 7: HR Manager Resolves Objection | REQ-OD-07: As an HR Manager, I want to resolve disputes between employees and managers about ratings so that the appraisal process remains fair and transparent. | Performance Management (PM) (Dispute log) | Notifications (Dispute resolution) | BR 31, 32 |
| 14 | Performance Management Sub-System Flow | Performance Management Sub-System Flow | Performance Management Sub-System Flow | Performance Management Sub-System Flow | Performance Management Sub-System Flow |
| 15 | Step | Actor | Action/Process | Supporting User Stories (US) and Rules (BR) | Outputs & Data Flow |
| 16 | 1: Template Definition | HR Manager | Configures the standardized appraisal template, defining the rating scales, name, type, and assigning it to organizational units/departments. | US: REQ-PP-01: Configure standardized appraisal templates and rating scales. | Standardized templates are created and saved for re-use. |
| 17 | 2: Cycle Creation & Setup | HR Employee / HR Manager | Defines and schedules the appraisal cycle (Name, Start Date, End Date) and subsequently assigns appraisal forms and templates to the relevant employees and managers (e.g., Line Manager) in bulk for efficiency. | US: REQ-PP-02: Define and schedule appraisal cycles (used for defining dates/scope).<br>US: REQ-PP-05: Assign appraisal forms and templates to employees and managers in bulk.<br>Input: Organizational Structure (OS) is needed for reviewer chain/reporting lines. | Cycle and template assignments are generated; notifications are sent to the assigned managers. |
| 18 | 3: Manager Evaluation | Line Manager aka Head of Department | Views the assigned appraisal forms (REQ-PP-13) and accesses the system to complete structured appraisal ratings for their direct reports. The manager adds comments, examples, and development recommendations to provide contextual feedback (REQ-AE-04). | US: REQ-AE-03: Access and complete structured appraisal ratings for my direct reports.<br>US: REQ-AE-04: Add comments, examples and development recommendations.<br>Input: Time Management (TM) data (attendance and punctuality) may inform ratings. | Manager ratings and scores are recorded in the Performance Management (PM) module. |
| 19 | 4: HR Monitoring & Publication | HR Employee / HR Manager | The HR Manager tracks appraisal completion via a consolidated dashboard (REQ-AE-10) and the HR Employee monitors progress (REQ-AE-06). Once the department manager completes the forms, the HR Employee takes the step to publish the final rating to all department employees. | US: REQ-AE-10: Consolidated dashboard that tracks appraisal completion.<br>US: REQ-AE-06: Monitor appraisal progress and send reminders. | Finalized appraisal record is created; employee receives notification (N-022). |
| 20 | 5: Employee Receipt & Profile Update | Employee | Employee views the final ratings, feedback, and development notes (REQ-OD-01). The system automatically saves the appraisal details (date, method, rating scale, and score) onto the employee's permanent profile data. | US: REQ-OD-01: View final ratings, feedback, and development notes.<br>BR 6: Employee Appraisals are saved on the profile, where information like appraisal date, method, rating scale and score are recorded. | Final score/rating is recorded in the Employee Profile (EP) module. |
| 21 | 6: Objection Window (Decision Point) | Employee | The employee may use the 7-day window to flag or raise a concern about the rating (REQ-AE-07) to record a dispute. | US: REQ-AE-07: Flag or raise a concern about a rating during the cycle.<br>BR 31: Employees have the right to file a formal appeal within a pre-set time window after receiving an appraisal’s outcome. | Dispute record is created in the PM module. If no objection is filed, the process proceeds to End (Final Log). If an objection is filed, the process proceeds to Step 7. |
| 22 | 7: HR Manager Dispute Resolution | HR Manager | The HR Manager resolves the dispute (REQ-OD-07).<br> A) Deny Objection: The original rating is finalized and locked on the profile.<br>B) Approve & Change: The rating is adjusted, and the new score is reflected on the profile. | US: REQ-OD-07: Resolve disputes between employees and managers about ratings.<br>BR 32: Appeals must be reviewed by HR... and outcomes must be logged in the system. | Final rating (original or changed) is officially logged in the PM module, updating the EP module accordingly. |
| 23 | End: Final Log | System | Finalized appraisal record is archived and made available for historical trend analysis and outcome reports. | US: REQ-OD-08: Access past appraisal history and multi-cycle trend views.<br>US: REQ-OD-06: Generate and export outcome reports. | Final historical record saved and archived. |