# Project Checklist — Employee Profile

> Generated from the uploaded HTML/spreadsheet export. CSS, boilerplate, and visual styling were ignored; table content was preserved as implementation requirements.

## 1. Project Overview & Scope
- **Core Objective:** Manage employee profile self-service, manager visibility, HR master-data editing, profile change approvals, status updates, and cross-module employee data flows.
- **Target Audience/User Roles:** Department Manager, Employee, employee, HR Admin, HR admin, HR Manager, Manager, manager, System, System Admin, system admin
- **Source Coverage:** 11 non-empty extracted table rows; 2 actionable requirement/action rows converted into checklist items.

## 2. Functional Requirements Checklist

### General Requirements
- [ ] **1. Employee Self-Service (View, Photo Update, Request Correction):** Implement/support this requirement exactly as described in the source row.
  - **User Stories Needed (IDs/titles):** US-E2-04: As an employee, I want to view my full employee profile. US-E2-05: As an employee, I want to update my contact information (e.g., phone number, address). US-E2-12: As an employee, I want to add a short biography and upload a profile picture. US-E6-02: As an employee, I want to request corrections of data (e.g., job title or department).
  - **Inputs Needed from Other Sub‑Systems:** Performance Module: Appraisal history (Date, Type, Score). Organizational Structure: Employee’s assigned Position and Department.
  - **Downstream Sub‑Systems Depending on This Output:** Organizational Structure: If a correction request involves Position/Department, it might trigger an update/review in the Org Structure module. HR Admin/Manager Roles: All requests (US-E6-02, US-E2-06) feed directly into the HR Manager/Admin’s approval queue.
  - **Key BRs (IDs):** BR 2g, 2n, 2o (Address, Phone, Email requirement). BR 3h (Education Details storage requirement). BR 16 (Appraisal records saved on profile). BR 20a (Only authorized roles can modify data).
- [ ] **2. Department Manager View (Insight & Brief of Team):** Implement/support this requirement exactly as described in the source row.
  - **User Stories Needed (IDs/titles):** US-E4-01: As a manager, I want to view my team members’ profiles (excluding sensitive info). US-E4-02: As a manager, I want to see a summary of my team’s job titles, and departments. US-E6-03: As an HR Admin, I want to be able to search for employees data.
  - **Inputs Needed from Other Sub‑Systems:** Organizational Structure: Defines the direct supervisor/reporting line by position, which determines the team (direct reports) shown in this view.
  - **Downstream Sub‑Systems Depending on This Output:** Performance Module: Manager’s review of employee profile data supports initiating performance reviews or setting objectives.
  - **Key BRs (IDs):** BR 3d, 3e (Department/Supervisor links required). BR 10c (Pay Grade/Band definition). BR 18b (Privacy restrictions applied for Line Managers on sensitive data). BR 41b (Direct Managers see their team only).

## 3. Data & State Requirements

### Entities / Fields / Inputs Mentioned
- Performance Module: Appraisal history (Date, Type, Score). Organizational Structure: Employee’s assigned Position and Department.
- Organizational Structure: Defines the direct supervisor/reporting line by position, which determines the team (direct reports) shown in this view.

### Outputs / Downstream Integrations / Data Flow
- Organizational Structure: If a correction request involves Position/Department, it might trigger an update/review in the Org Structure module. HR Admin/Manager Roles: All requests (US-E6-02, US-E2-06) feed directly into the HR Manager/Admin’s approval queue.
- Performance Module: Manager’s review of employee profile data supports initiating performance reviews or setting objectives.

### IDs / Rules / Status Markers Detected
- BR, NFR-14, US, US-E2-03, US-E2-04, US-E2-05, US-E2-06, US-E2-12, US-E4-01, US-E4-02, US-E6-02, US-E6-03, US-E7-04, US-E7-05, US-EP-04, US-EP-05

## 4. Technical & Non-Functional Requirements

### Constraints and Business Rules Extracted
- BR 2g, 2n, 2o (Address, Phone, Email requirement). BR 3h (Education Details storage requirement). BR 16 (Appraisal records saved on profile). BR 20a (Only authorized roles can modify data).
- BR 3d, 3e (Department/Supervisor links required). BR 10c (Pay Grade/Band definition). BR 18b (Privacy restrictions applied for Line Managers on sensitive data). BR 41b (Direct Managers see their team only).

### UX / Edge Cases Explicitly or Strongly Implied by Source
- Approval/rejection paths must have clear status tracking and user feedback.
- Secure login and role-based access control must protect restricted operations.
- Role-based access must restrict what each actor can view or modify.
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

| Row | Column A | Column B | Column C | Column D | Column E |
|---|---|---|---|---|---|
| 1 | Requirement Name | User Stories Needed (IDs/titles) | Inputs Needed from Other Sub‑Systems | Downstream Sub‑Systems Depending on This Output | Key BRs (IDs) |
| 2 | 1. Employee Self-Service (View, Photo Update, Request Correction) | US-E2-04: As an employee, I want to view my full employee profile. US-E2-05: As an employee, I want to update my contact information (e.g., phone number, address). US-E2-12: As an employee, I want to add a short biography and upload a profile picture. US-E6-02: As an employee, I want to request corrections of data (e.g., job title or department). | Performance Module: Appraisal history (Date, Type, Score). Organizational Structure: Employee’s assigned Position and Department. | Organizational Structure: If a correction request involves Position/Department, it might trigger an update/review in the Org Structure module. HR Admin/Manager Roles: All requests (US-E6-02, US-E2-06) feed directly into the HR Manager/Admin’s approval queue. | BR 2g, 2n, 2o (Address, Phone, Email requirement). BR 3h (Education Details storage requirement). BR 16 (Appraisal records saved on profile). BR 20a (Only authorized roles can modify data). |
| 3 | 2. Department Manager View (Insight & Brief of Team) | US-E4-01: As a manager, I want to view my team members’ profiles (excluding sensitive info). US-E4-02: As a manager, I want to see a summary of my team’s job titles, and departments. US-E6-03: As an HR Admin, I want to be able to search for employees data. | Organizational Structure: Defines the direct supervisor/reporting line by position, which determines the team (direct reports) shown in this view. | Performance Module: Manager’s review of employee profile data supports initiating performance reviews or setting objectives. | BR 3d, 3e (Department/Supervisor links required). BR 10c (Pay Grade/Band definition). BR 18b (Privacy restrictions applied for Line Managers on sensitive data). BR 41b (Direct Managers see their team only). |
| 4 | 3. HR Manager/System Admin (Master Data Management & Approval) | US-EP-04: As an HR admin, I want to edit any part of an employee’s profile. US-E2-03: As an HR admin, I want to review and approve employee-submitted profile changes before applying them. US-EP-05: As an HR admin, I want to deactivate an employee’s profile upon termination or resignation. US-E7-05: As an HR admin, I want to assign roles and access permissions to each employee. | Onboarding Module: Triggers the creation of the employee profile upon contract signing, setting initial Name, ID, DOB, Date of Hire, and Contract Type. Leaves Module / Offboarding Module: Actions (Resignation/Termination) automatically set the Current Status field (Active, Suspended, Retired, etc.). | Payroll & Benefits Module: Updates to Pay Grade, Contract Type, or Status (Active/Suspended/Terminated) directly impact payroll calculations and payment blocking. Time Management Module: Status updates (e.g., On Leave, Suspended) must sync to time tracking. | BR 20a (Only authorized roles can create/modify data). BR 3j (Employee status definition for system access control). BR 3b, 3f, 3g (Date of Hire, Contract Type requirements). BR 22 (Trace all editing, changes, and cancellations in a timestamped and trailed manner). |
| 5 | Action | Actor | Action/Process | Supporting User Stories (US) and Rules (BR) | Outputs & Data Flow |
| 6 | 1. View Personal Profile (Self-Service) | Employee | Secure access, authentication, and retrieval of PII (personally identifiable information), employment details (Position, Department, Pay Grade, Appraisals History) | US-E2-04: As an employee, I want to view my full employee profile. BR 2a-r: System must record specific personal and job data. NFR-14: All users shall authenticate via secure login and role-based access control. | Outputs: Display of Employee Profile data (Name, ID, Status, Pay Grade, etc.). Data Flow: Retrieves Appraisal history from the Performance module. |
| 7 | 2. Update Self-Service Data (Immediate Update) | Department Employee | Direct modification and saving of non-critical data points (Profile Picture, Phone, Email, Address). | US-E2-12: As an employee, I want to upload a profile picture. US-E2-05: As an employee, I want to update my contact information (e.g., phone number, address). BR 2n, 2o, 2g: Requirements for Phone, Email, and Address data. | Output: Update Employee Profile Master Data. Data Flow: Triggers Notification N-037 (Profile updated) to employee & HR. All actions traced per BR 22. |
| 8 | 3. Submit Request for Correction/Change | Department Employee | Submission of formal request to modify critical, HR-governed data (e.g., Name, National ID, Position, Marital Status). | US-E6-02: As an employee, I want to request corrections of data (e.g., job title or department). US-E2-06: As an employee, I want to submit requests to change legal name or marital status. BR 20a: Only authorized roles can create and/or modify profile data. | Output: Creation of a Pending Change Request record. Data Flow: Notification N-040 (Profile change request submitted) sent to HR/Manager. |
| 9 | 4. View Team Brief (Manager Insight) | Department Manager | Secure access to team list, displaying non-sensitive, summarized profile data filtered by direct reporting line hierarchy. | US-E4-01: As a manager, I want to view my team members’ profiles (excluding sensitive info). US-E4-02: As a manager, I want to see a summary of my team’s job titles, and departments. BR 41b: Direct Managers see their team only. BR 18b: Privacy restrictions should be applied for Department Managers on sensitive data. | Output: Display of summarized team list (Name, Position, Department, Date of Hire, Status). Data Flow: Retrieves team structure from Organizational Structure Module. |
| 10 | 5. Review and Process Change Request | HR Manager, HR Admin | Review pending change request, validate compliance, and either approve (apply changes to master record) or reject. | US-E2-03: As an HR admin, I want to review and approve employee-submitted profile changes before applying them. US-E7-04: As a system admin, I want to configure workflow rules. BR 36: All changes must be made via workflow approval. BR 22: Traces any editing, changes, and cancellations in a timestamped and trailed manner. | Output: If Approved: Update Employee Profile Master Data. If change affects hierarchy (Position/Department), trigger update/request in Organizational Structure Module (Dependency 13). If Rejected: Status of request updated to "Rejected." Data Flow: Notification N-037 (Profile updated/rejected) sent to employee. |
| 11 | 6. Master Data Edit/Management | HR Manager, HR Admin | Direct access to edit/modify any employee profile field (PII, Pay Grade, Status, Hire Date) and configure system rules. | US-EP-04: As an HR admin, I want to edit any part of an employee’s profile. US-E7-05: As an HR admin, I want to assign roles and access permissions. BR 3j: Employee status (Active, On Leave, Suspended, Retired) controls system access. BR 20a: Only authorized roles can create and/or modify profile data. | Output: Direct update to Employee Profile Master Data. Data Flow: If Status changes (e.g., Terminated/Suspended), automatic synchronization (BR 20, BR 17) triggers updates to Payroll (to block payment) and Time Management. If Pay Grade changes, automatically updates salary/payroll module (Dependency 40). |