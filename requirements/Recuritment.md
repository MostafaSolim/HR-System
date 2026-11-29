# Project Checklist — Recuritment

> Generated from the uploaded HTML/spreadsheet export. CSS, boilerplate, and visual styling were ignored; table content was preserved as implementation requirements.

## 1. Project Overview & Scope
- **Core Objective:** Manage recruitment, onboarding, and offboarding flows from job posting and candidate tracking through signed offers, employee setup, clearance, and final settlement.
- **Target Audience/User Roles:** Candidate, Employee, HR Employee, HR Empolyee, HR Manager, Line Manager, Manager, New Hire, Payroll Specialist, System, System Admin
- **Source Coverage:** 39 non-empty extracted table rows; 29 actionable requirement/action rows converted into checklist items.

## 2. Functional Requirements Checklist

### General Requirements
- [ ] **Setup & Task Management:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** Onboarding Process
  - **User Stories Needed (IDs/titles):** As an HR Empolyee, I want to upload signed contract and candidate required forms and templates to initiate the on boarding process.
  - **Inputs Needed from Other Sub‑Systems:** None (Configuration)
  - **Downstream Sub‑Systems Depending on This Output:** New Hire Tracker (ONB-004)
  - **Key BRs (IDs):** Added By us
- [ ] **Setup & Task Management:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** Onboarding Process
  - **User Stories Needed (IDs/titles):** ONB-001
  - **Inputs Needed from Other Sub‑Systems:** None (Configuration)
  - **Downstream Sub‑Systems Depending on This Output:** New Hire Tracker (ONB-004)
  - **Key BRs (IDs):** BR 8, 11
- [ ] **Setup & Task Management:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** Onboarding Process
  - **User Stories Needed (IDs/titles):** ONB-002
  - **Inputs Needed from Other Sub‑Systems:** Recruitment (Signed Offer Letter/Contract)
  - **Downstream Sub‑Systems Depending on This Output:** Employee Profile (EP)
  - **Key BRs (IDs):** BR 17(a, b)
- [ ] **Setup & Task Management:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** Onboarding Process
  - **User Stories Needed (IDs/titles):** ONB-004
  - **Inputs Needed from Other Sub‑Systems:** None (Onboarding Checklist Data)
  - **Downstream Sub‑Systems Depending on This Output:** Notifications (N)
  - **Key BRs (IDs):** BR 11(a, b)
- [ ] **Setup & Task Management:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** Onboarding Process
  - **User Stories Needed (IDs/titles):** ONB-005
  - **Inputs Needed from Other Sub‑Systems:** Notifications Module (N)
  - **Key BRs (IDs):** BR 12
- [ ] **Document Mgmt & Compliance:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** Onboarding Process
  - **User Stories Needed (IDs/titles):** ONB-007
  - **Inputs Needed from Other Sub‑Systems:** None (New Hire Input)
  - **Downstream Sub‑Systems Depending on This Output:** Employee Profile (EP)
  - **Key BRs (IDs):** BR 7
- [ ] **Access, Resources & Provisioning:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** Onboarding Process
  - **User Stories Needed (IDs/titles):** ONB-009
  - **Inputs Needed from Other Sub‑Systems:** Employee Profile (New Hire Record)
  - **Downstream Sub‑Systems Depending on This Output:** Notifications (N) to IT/Access Systems, Payroll
  - **Key BRs (IDs):** BR 9(b)
- [ ] **Access, Resources & Provisioning:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** Onboarding Process
  - **User Stories Needed (IDs/titles):** ONB-012
  - **Downstream Sub‑Systems Depending on This Output:** Notifications (N) to Facilities/Admin Systems
  - **Key BRs (IDs):** BR 9(c)
- [ ] **Access, Resources & Provisioning:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** Onboarding Process
  - **User Stories Needed (IDs/titles):** ONB-013
  - **Inputs Needed from Other Sub‑Systems:** System Admin Configuration
  - **Downstream Sub‑Systems Depending on This Output:** IT/Access Systems, Offboarding
  - **Key BRs (IDs):** BR 9(b), 20
- [ ] **Payroll & Benefits Initiation:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** Onboarding Process
  - **User Stories Needed (IDs/titles):** ONB-018
  - **Inputs Needed from Other Sub‑Systems:** Recruitment (Contract Signing Date)
  - **Downstream Sub‑Systems Depending on This Output:** Payroll Module (PY)
  - **Key BRs (IDs):** BR 9(a)
- [ ] **Payroll & Benefits Initiation:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** Onboarding Process
  - **User Stories Needed (IDs/titles):** ONB-019
  - **Inputs Needed from Other Sub‑Systems:** Recruitment (Contract Details)
  - **Downstream Sub‑Systems Depending on This Output:** Payroll Module (PY)
  - **Key BRs (IDs):** BR 9(a)
- [ ] **Termination & Resignation Initiation:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** Offboarding Process
  - **User Stories Needed (IDs/titles):** OFF-001
  - **Inputs Needed from Other Sub‑Systems:** Performance Management (PM) (Warnings/Low Scores)
  - **Downstream Sub‑Systems Depending on This Output:** Offboarding Approval Workflow
  - **Key BRs (IDs):** BR 4
- [ ] **Clearance, Handover & Access Revocation:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** Offboarding Process
  - **User Stories Needed (IDs/titles):** OFF-006
  - **Inputs Needed from Other Sub‑Systems:** None (Configuration)
  - **Downstream Sub‑Systems Depending on This Output:** Clearance Workflow (OFF-010)
  - **Key BRs (IDs):** BR 13(a)
- [ ] **Clearance, Handover & Access Revocation:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** Offboarding Process
  - **User Stories Needed (IDs/titles):** OFF-007
  - **Inputs Needed from Other Sub‑Systems:** Employee Profile (Inactive Status)
  - **Downstream Sub‑Systems Depending on This Output:** Notifications (N) IT/Access Systems
  - **Key BRs (IDs):** BR 3(c), 19
- [ ] **Clearance, Handover & Access Revocation:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** Offboarding Process
  - **User Stories Needed (IDs/titles):** OFF-010
  - **Inputs Needed from Other Sub‑Systems:** Clearance Status Updates (from Depts)
  - **Downstream Sub‑Systems Depending on This Output:** Payroll (Final Settlement)
  - **Key BRs (IDs):** BR 13(b, c), 14
- [ ] **Exit Settlements & Benefits:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** Offboarding Process
  - **User Stories Needed (IDs/titles):** OFF-013
  - **Inputs Needed from Other Sub‑Systems:** Leaves Module (Balance), Employee Profile (Benefits)
  - **Downstream Sub‑Systems Depending on This Output:** Payroll Module (PY)
  - **Key BRs (IDs):** BR 9, 11
- [ ] **Termination & Resignation Initiation:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** Offboarding Process
  - **User Stories Needed (IDs/titles):** OFF-018, OFF-019
  - **Inputs Needed from Other Sub‑Systems:** Employee Profile (Resignation Reason)
  - **Downstream Sub‑Systems Depending on This Output:** Offboarding Approval Workflow
  - **Key BRs (IDs):** BR 6

### The streamlined Onboarding process focuses on compliance and provisioning, bypassing many softer integration steps (like analytics, dedicated L&D auto-assignment, and buddy programs).
- [ ] **Initiate Onboarding & Profile Creation: The HR Employee uploads the signed contract, candidate required forms, and templates to formally initiate onboarding. The system must create/activate the Employee Profile from the signed contract details (ONB-002).:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 1. Initiation & Profile Creation
  - **Actor:** HR Employee
  - **Key User Stories Supported:** ONB-002 (Create Employee Profile from contract)
  - **Output/System Trigger:** Employee Profile (EP) Activated with unique ID. Employee status set to 'Probation'.
- [ ] **Checklist Creation: HR Manager creates and assigns the onboarding task checklist to the new hire and responsible departments (ONB-001).:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 2. Compliance & Task Assignment
  - **Actor:** HR Manager
  - **Key User Stories Supported:** ONB-001 (Create onboarding task checklists)
  - **Output/System Trigger:** New Hire receives task list viewable via the onboarding steps tracker (ONB-004).
- [ ] **Document Upload & Tracking: New Hire views the tracker (ONB-004), receives reminders (ONB-005), and uploads required documents (e.g., IDs, contracts, certifications) (ONB-007).:** Implement/support this requirement exactly as described in the source row.
  - **Actor:** New Hire
  - **Key User Stories Supported:** ONB-004 (View onboarding steps tracker), ONB-005 (Receive reminders), ONB-007 (Upload documents)
  - **Output/System Trigger:** Documents stored in the Employee Profile. System sends notifications for pending tasks.
- [ ] **Resource Reservation: Reserves and tracks physical equipment, desk space, and access cards (ONB-012).:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 3. Provisioning & Asset Allocation
  - **Actor:** HR Employee
  - **Key User Stories Supported:** ONB-012 (Reserve/track equipment)
  - **Output/System Trigger:** Task generated for Admin/Facilities for allocation.
- [ ] **Account Provisioning: System automatically provisions IT access (payroll, email, systems) and schedules automatic access revocation upon future exit (ONB-009, ONB-013).:** Implement/support this requirement exactly as described in the source row.
  - **Actor:** System Admin / HR Manager
  - **Key User Stories Supported:** ONB-009 (Provision system access), ONB-013 (Automated account provisioning & scheduled revocation)
  - **Output/System Trigger:** Access granted/logged; future Offboarding access revocation is scheduled.
- [ ] **Payroll/Benefits Initiation: The system automatically handles payroll initiation based on the contract start date and automatically processes signing bonuses (ONB-018, ONB-019).:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 4. Payroll Initiation
  - **Actor:** HR Manager
  - **Key User Stories Supported:** ONB-018 (Auto handle payroll initiation), ONB-019 (Auto process signing bonuses)
  - **Output/System Trigger:** Tasks generated for Payroll Specialist. Payroll Module (PY) receives contract details and triggers REQ-PY-23 and REQ-PY-27 execution.

### The streamlined Offboarding process prioritizes compliance, clearance, asset recovery, and financial settlement.
- [ ] **Resignation Request: Employee submits a Resignation request with reasoning (OFF-018, OFF-019).:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 1. Separation Initiation
  - **Actor:** Employee
  - **Key User Stories Supported:** OFF-018, OFF-019 (Request and track resignation)
  - **Output/System Trigger:** Offboarding Approval Workflow initiated (Manager → Finance → HR). The effective last working day and reason are recorded.
- [ ] **Termination Initiation: Initiates termination reviews based on performance data/warnings (OFF-001).:** Implement/support this requirement exactly as described in the source row.
  - **Actor:** HR Manager
  - **Key User Stories Supported:** OFF-001 (Initiate termination reviews)
  - **Output/System Trigger:** Requires justification and pre-defined approval path. Must adhere to legal requirements (e.g., minimum two warnings).
- [ ] **Access Revocation: System revokes system and account access upon termination (OFF-007).:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 2. Clearance & Asset Recovery
  - **Actor:** System Admin
  - **Key User Stories Supported:** OFF-007 (Revoke system and account access)
  - **Output/System Trigger:** Employee Login disabled; Profile status updated to Inactive (Fired/Terminated/Resigned).
- [ ] **Clearance Workflow Initiation: Initiates the offboarding checklist for asset recovery (IT assets, ID cards, equipment) (OFF-006).:** Implement/support this requirement exactly as described in the source row.
  - **Actor:** HR Manager
  - **Key User Stories Supported:** OFF-006 (Offboarding checklist)
  - **Output/System Trigger:** Clearance Checklist generated.
- [ ] **Multi-Department Sign-off: Manages multi-department exit clearance sign-offs (IT, Finance, Facilities, Line Manager) (OFF-010).:** Implement/support this requirement exactly as described in the source row.
  - **Actor:** HR Manager
  - **Key User Stories Supported:** OFF-010 (Multi-department exit clearance sign-offs)
  - **Output/System Trigger:** System tracks completion; final approvals/signature form must be filed to HR to complete.
- [ ] **Final Pay Trigger: Sends offboarding notification to trigger benefits termination and final pay calculation (OFF-013).:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 3. Final Settlement
  - **Actor:** HR Manager
  - **Key User Stories Supported:** OFF-013 (Trigger benefits termination and final pay calc)
  - **Output/System Trigger:** Leaves’ Balance is reviewed and settled (unused leave converted to encashment). Benefits plans are auto-terminated. Payroll Module (PY) is triggered to process final settlement (OFF-023, OFF-024)

## 3. Data & State Requirements

### Entities / Fields / Inputs Mentioned
- None (Configuration)
- Recruitment (Signed Offer Letter/Contract)
- None (Onboarding Checklist Data)
- Notifications Module (N)
- None (New Hire Input)
- Employee Profile (New Hire Record)
- System Admin Configuration
- Recruitment (Contract Signing Date)
- Recruitment (Contract Details)
- Performance Management (PM) (Warnings/Low Scores)
- Employee Profile (Inactive Status)
- Clearance Status Updates (from Depts)
- Leaves Module (Balance), Employee Profile (Benefits)
- Employee Profile (Resignation Reason)

### Outputs / Downstream Integrations / Data Flow
- New Hire Tracker (ONB-004)
- Employee Profile (EP)
- Notifications (N)
- Notifications (N) to IT/Access Systems, Payroll
- Notifications (N) to Facilities/Admin Systems
- IT/Access Systems, Offboarding
- Payroll Module (PY)
- Offboarding Approval Workflow
- Clearance Workflow (OFF-010)
- Notifications (N) IT/Access Systems
- Payroll (Final Settlement)
- Employee Profile (EP) Activated with unique ID. Employee status set to 'Probation'.
- New Hire receives task list viewable via the onboarding steps tracker (ONB-004).
- Documents stored in the Employee Profile. System sends notifications for pending tasks.
- Task generated for Admin/Facilities for allocation.
- Access granted/logged; future Offboarding access revocation is scheduled.
- Tasks generated for Payroll Specialist. Payroll Module (PY) receives contract details and triggers REQ-PY-23 and REQ-PY-27 execution.
- Offboarding Approval Workflow initiated (Manager → Finance → HR). The effective last working day and reason are recorded.
- Requires justification and pre-defined approval path. Must adhere to legal requirements (e.g., minimum two warnings).
- Employee Login disabled; Profile status updated to Inactive (Fired/Terminated/Resigned).
- Clearance Checklist generated.
- System tracks completion; final approvals/signature form must be filed to HR to complete.
- Leaves’ Balance is reviewed and settled (unused leave converted to encashment). Benefits plans are auto-terminated. Payroll Module (PY) is triggered to process final settlement (OFF-023, OFF-024)

### IDs / Rules / Status Markers Detected
- BR, OFF-001, OFF-006, OFF-007, OFF-010, OFF-013, OFF-018, OFF-019, OFF-023, OFF-024, ONB-001, ONB-002, ONB-004, ONB-005, ONB-007, ONB-009, ONB-012, ONB-013, ONB-018, ONB-019, PY, REQ-PY-23, REQ-PY-27

## 4. Technical & Non-Functional Requirements

### Constraints and Business Rules Extracted
- Added By us
- BR 8, 11
- BR 17(a, b)
- BR 11(a, b)
- BR 12
- BR 7
- BR 9(b)
- BR 9(c)
- BR 9(b), 20
- BR 9(a)
- BR 4
- BR 13(a)
- BR 3(c), 19
- BR 13(b, c), 14
- BR 9, 11
- BR 6

### UX / Edge Cases Explicitly or Strongly Implied by Source
- Approval/rejection paths must have clear status tracking and user feedback.
- Status changes such as inactive/suspended/terminated must block or alter downstream processes where stated.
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
- Filename spelling and module spelling are inconsistent; normalize to Recruitment/Onboarding/Offboarding in tickets and code.

## 7. Complete Extracted Source Rows Appendix

| Row | Column A | Column B | Column C | Column D | Column E | Column F |
|---|---|---|---|---|---|---|
| 1 | Phase | Requirement Name | User Stories Needed (IDs/titles) | Inputs Needed from Other Sub‑Systems | Downstream Sub‑Systems Depending on This Output | Key BRs (IDs) |
| 2 | Onboarding Process | Setup & Task Management | As an HR Empolyee, I want to upload signed contract and candidate required forms and templates to initiate the on boarding process. | None (Configuration) | New Hire Tracker (ONB-004) | Added By us |
| 3 | Onboarding Process | Setup & Task Management | ONB-001 | None (Configuration) | New Hire Tracker (ONB-004) | BR 8, 11 |
| 4 | Onboarding Process | Setup & Task Management | ONB-002 | Recruitment (Signed Offer Letter/Contract) | Employee Profile (EP) | BR 17(a, b) |
| 5 | Onboarding Process | Setup & Task Management | ONB-004 | None (Onboarding Checklist Data) | Notifications (N) | BR 11(a, b) |
| 6 | Onboarding Process | Setup & Task Management | ONB-005 | Notifications Module (N) |  | BR 12 |
| 7 | Onboarding Process | Document Mgmt & Compliance | ONB-007 | None (New Hire Input) | Employee Profile (EP) | BR 7 |
| 8 | Onboarding Process | Access, Resources & Provisioning | ONB-009 | Employee Profile (New Hire Record) | Notifications (N) to IT/Access Systems, Payroll | BR 9(b) |
| 9 | Onboarding Process | Access, Resources & Provisioning | ONB-012 |  | Notifications (N) to Facilities/Admin Systems | BR 9(c) |
| 10 | Onboarding Process | Access, Resources & Provisioning | ONB-013 | System Admin Configuration | IT/Access Systems, Offboarding | BR 9(b), 20 |
| 11 | Onboarding Process | Payroll & Benefits Initiation | ONB-018 | Recruitment (Contract Signing Date) | Payroll Module (PY) | BR 9(a) |
| 12 | Onboarding Process | Payroll & Benefits Initiation | ONB-019 | Recruitment (Contract Details) | Payroll Module (PY) | BR 9(a) |
| 13 | Offboarding Process | Termination & Resignation Initiation | OFF-001 | Performance Management (PM) (Warnings/Low Scores) | Offboarding Approval Workflow | BR 4 |
| 14 | Offboarding Process | Clearance, Handover & Access Revocation | OFF-006 | None (Configuration) | Clearance Workflow (OFF-010) | BR 13(a) |
| 15 | Offboarding Process | Clearance, Handover & Access Revocation | OFF-007 | Employee Profile (Inactive Status) | Notifications (N) IT/Access Systems | BR 3(c), 19 |
| 16 | Offboarding Process | Clearance, Handover & Access Revocation | OFF-010 | Clearance Status Updates (from Depts) | Payroll (Final Settlement) | BR 13(b, c), 14 |
| 17 | Offboarding Process | Exit Settlements & Benefits | OFF-013 | Leaves Module (Balance), Employee Profile (Benefits) | Payroll Module (PY) | BR 9, 11 |
| 18 | Offboarding Process | Termination & Resignation Initiation | OFF-018, OFF-019 | Employee Profile (Resignation Reason) | Offboarding Approval Workflow | BR 6 |
| 19 | Workflow for Minimized Onboarding and Offboarding |  |  |  |  |  |
| 20 | The workflow begins with the successful completion of the Recruitment phase (the accepted offer/signed contract), which is necessary to initiate Onboarding, and concludes with the final employee exit and deactivation. |  |  |  |  |  |
| 21 | Phase 2: Minimized Onboarding Workflow |  |  |  |  |  |
| 22 | The streamlined Onboarding process focuses on compliance and provisioning, bypassing many softer integration steps (like analytics, dedicated L&D auto-assignment, and buddy programs). |  |  |  |  |  |
| 23 | Step | Actor | Action/Process | Key User Stories Supported | Output/System Trigger |  |
| 24 | 1. Initiation & Profile Creation | HR Employee | Initiate Onboarding & Profile Creation: The HR Employee uploads the signed contract, candidate required forms, and templates to formally initiate onboarding. The system must create/activate the Employee Profile from the signed contract details (ONB-002). | ONB-002 (Create Employee Profile from contract) | Employee Profile (EP) Activated with unique ID. Employee status set to 'Probation'. |  |
| 25 | 2. Compliance & Task Assignment | HR Manager | Checklist Creation: HR Manager creates and assigns the onboarding task checklist to the new hire and responsible departments (ONB-001). | ONB-001 (Create onboarding task checklists) | New Hire receives task list viewable via the onboarding steps tracker (ONB-004). |  |
| 26 |  | New Hire | Document Upload & Tracking: New Hire views the tracker (ONB-004), receives reminders (ONB-005), and uploads required documents (e.g., IDs, contracts, certifications) (ONB-007). | ONB-004 (View onboarding steps tracker), ONB-005 (Receive reminders), ONB-007 (Upload documents) | Documents stored in the Employee Profile. System sends notifications for pending tasks. |  |
| 27 | 3. Provisioning & Asset Allocation | HR Employee | Resource Reservation: Reserves and tracks physical equipment, desk space, and access cards (ONB-012). | ONB-012 (Reserve/track equipment) | Task generated for Admin/Facilities for allocation. |  |
| 28 |  | System Admin / HR Manager | Account Provisioning: System automatically provisions IT access (payroll, email, systems) and schedules automatic access revocation upon future exit (ONB-009, ONB-013). | ONB-009 (Provision system access), ONB-013 (Automated account provisioning & scheduled revocation) | Access granted/logged; future Offboarding access revocation is scheduled. |  |
| 29 | 4. Payroll Initiation | HR Manager | Payroll/Benefits Initiation: The system automatically handles payroll initiation based on the contract start date and automatically processes signing bonuses (ONB-018, ONB-019). | ONB-018 (Auto handle payroll initiation), ONB-019 (Auto process signing bonuses) | Tasks generated for Payroll Specialist. Payroll Module (PY) receives contract details and triggers REQ-PY-23 and REQ-PY-27 execution. |  |
| 30 | -------------------------------------------------------------------------------- |  |  |  |  |  |
| 31 | Phase 3: Minimized Offboarding Workflow |  |  |  |  |  |
| 32 | The streamlined Offboarding process prioritizes compliance, clearance, asset recovery, and financial settlement. |  |  |  |  |  |
| 33 | Step | Actor | Action/Process | Key User Stories Supported | Output/System Trigger |  |
| 34 | 1. Separation Initiation | Employee | Resignation Request: Employee submits a Resignation request with reasoning (OFF-018, OFF-019). | OFF-018, OFF-019 (Request and track resignation) | Offboarding Approval Workflow initiated (Manager → Finance → HR). The effective last working day and reason are recorded. |  |
| 35 |  | HR Manager | Termination Initiation: Initiates termination reviews based on performance data/warnings (OFF-001). | OFF-001 (Initiate termination reviews) | Requires justification and pre-defined approval path. Must adhere to legal requirements (e.g., minimum two warnings). |  |
| 36 | 2. Clearance & Asset Recovery | System Admin | Access Revocation: System revokes system and account access upon termination (OFF-007). | OFF-007 (Revoke system and account access) | Employee Login disabled; Profile status updated to Inactive (Fired/Terminated/Resigned). |  |
| 37 |  | HR Manager | Clearance Workflow Initiation: Initiates the offboarding checklist for asset recovery (IT assets, ID cards, equipment) (OFF-006). | OFF-006 (Offboarding checklist) | Clearance Checklist generated. |  |
| 38 |  | HR Manager | Multi-Department Sign-off: Manages multi-department exit clearance sign-offs (IT, Finance, Facilities, Line Manager) (OFF-010). | OFF-010 (Multi-department exit clearance sign-offs) | System tracks completion; final approvals/signature form must be filed to HR to complete. |  |
| 39 | 3. Final Settlement | HR Manager | Final Pay Trigger: Sends offboarding notification to trigger benefits termination and final pay calculation (OFF-013). | OFF-013 (Trigger benefits termination and final pay calc) | Leaves’ Balance is reviewed and settled (unused leave converted to encashment). Benefits plans are auto-terminated. Payroll Module (PY) is triggered to process final settlement (OFF-023, OFF-024) |  |