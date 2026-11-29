# Project Checklist — Copy of Payroll

> Generated from the uploaded HTML/spreadsheet export. CSS, boilerplate, and visual styling were ignored; table content was preserved as implementation requirements.

## 1. Project Overview & Scope
- **Core Objective:** Define and implement payroll configuration, payroll run execution, payslip tracking, disputes/claims, refunds, approvals, and compliance rules.
- **Target Audience/User Roles:** Employee, System, System Admin
- **Source Coverage:** 25 non-empty extracted table rows; 20 actionable requirement/action rows converted into checklist items.

## 2. Functional Requirements Checklist

### General Requirements
- [ ] **Payroll Configuration & Policy Setup:** Implement/support this requirement exactly as described in the source row.
- [ ] **Payroll policies configuration (Create , Edit ,View) status :draft:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Define structure
  - **User Stories Needed (IDs/titles):** REQ-PY-1
  - **Key BRs (IDs):** BR 1, BR 9
- [ ] **Pay grades(Grade,Salary bands) configuration : pay ranges for departments, (Create , Edit ,View) status :draft:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Define structure
  - **User Stories Needed (IDs/titles):** REQ-PY-2
  - **Inputs Needed from Other Sub‑Systems:** Organizational Structure (Job Grade/Band)
  - **Key BRs (IDs):** BR 10
- [ ] **Pay types configuration (Create , Edit ,View) status :draft:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Define structure
  - **User Stories Needed (IDs/titles):** REQ-PY-5
  - **Key BRs (IDs):** BR 1, BR 2
- [ ] **Allowance configuration (Create , Edit ,View) status :draft:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Define structure
  - **User Stories Needed (IDs/titles):** REQ-PY-7
  - **Key BRs (IDs):** BR9
- [ ] **Signing Bonses and Payroll initiation configuration (Create , Edit ,View) status :draft:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Define structure
  - **User Stories Needed (IDs/titles):** REQ-PY-19
  - **Inputs Needed from Other Sub‑Systems:** Onboarding (Contract details)
- [ ] **Resignation and termination compensations and benefits and their terms configuration (Create , Edit ,View) status :draft:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Define structure
  - **User Stories Needed (IDs/titles):** REQ-PY-20
  - **Inputs Needed from Other Sub‑Systems:** Offboarding (Severance rules/terms)
- [ ] **Tax rules and laws (e.g., progressive tax rates, exemptions, threshold) configuration (Create ,View) status :draft?:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 2. Embed Compliance
  - **User Stories Needed (IDs/titles):** REQ-PY-10
  - **Key BRs (IDs):** BR 5, BR 6
- [ ] **Legal rules update when laws change (Edit):** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 2. Embed Compliance
  - **User Stories Needed (IDs/titles):** REQ-PY-12
- [ ] **Insurance brackets configuration with defined salary ranges and contribution percentages for both employer and employee (Create , Edit ,View) status :draft:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 2. Embed Compliance
  - **User Stories Needed (IDs/titles):** REQ-PY-21
  - **Key BRs (IDs):** BR 7, BR 8
- [ ] **Company-wide settings configuration (like pay dates, time zone, and currency) ( Create , Edit ,View) status :draft?:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 3. Configure system
  - **User Stories Needed (IDs/titles):** REQ-PY-15
  - **Key BRs (IDs):** BR 3
- [ ] **Back up data regularly:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 3. Configure system
  - **User Stories Needed (IDs/titles):** REQ-PY-16
- [ ] **Payroll System configuration approva/disapproval (Edit, Approve/Disapprove, delete) execluding insurance:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 4. Approve Configuration
  - **User Stories Needed (IDs/titles):** REQ-PY-18
- [ ] **Review and update insurance brackets configuration (approve?,Edit, View, delete?):** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 5. HR oversight
  - **User Stories Needed (IDs/titles):** REQ-PY-22
- [ ] **1.1. Statutory & Tax Compliance Definition:** Implement/support this requirement exactly as described in the source row.
  - **User Stories Needed (IDs/titles):** REQ-PY-10,REQ-PY-12, REQ-PY-21 REQ-PY-22
  - **Inputs Needed from Other Sub‑Systems:** Organizational Structure: Provides country/entity mapping for cross-country tax and statutory deduction rules. Legal/Policy Admin: Defines tax and social insurance laws/brackets.
  - **Downstream Sub‑Systems Depending on This Output:** Payroll Processing & Execution: Uses the configured tax and insurance brackets to auto-apply statutory deductions
  - **Key BRs (IDs):** Must identify minimum salary brackets enforced by Local Labor Law. Must identify the payroll income taxes’ brackets. Must identify the social insurances’ brackets enforced through Social Insurance and Pensions Law. Must support multiple tax components (e.g., exemptions). Must support country-specific tax and statutory deduction rules. (
- [ ] **1.2. Compensation Structure & Pay Grades:** Implement/support this requirement exactly as described in the source row.
  - **User Stories Needed (IDs/titles):** REQ-PY-2,REQ-PY-5,
  - **Inputs Needed from Other Sub‑Systems:** Employee Profile: Supplies salary basis, contract type, role type. Organizational Structure: Used to link pay scales by grade, department, or location.
  - **Downstream Sub‑Systems Depending on This Output:** Payroll Processing & Execution: Applies salary limits and appropriate calculation formulas based on pay type (e.g., hourly contracts link to Time Management)
  - **Key BRs (IDs):** The system must require an active employment contract. Must calculate base salary according to contract terms. Allows for multiple pay scales configurable by grade, department, or location. Must support multi-currency configurations.
- [ ] **1.3. Allowance, Deduction & Cap Rules:** Implement/support this requirement exactly as described in the source row.
  - **User Stories Needed (IDs/titles):** REQ-PY-1,REQ-PY-7,
  - **Inputs Needed from Other Sub‑Systems:** Time Management: Provides overtime definitions and rules for calculation methods (e.g., multipliers 1.25x, 1.5x, 2.0x)
  - **Downstream Sub‑Systems Depending on This Output:** Payroll Processing & Execution: Applies rules for calculating allowances and enforcing payment caps.
- [ ] **1.4. System Initiation & Offboarding Policy:** Implement/support this requirement exactly as described in the source row.
  - **User Stories Needed (IDs/titles):** REQ-PY-19,REQ-PY-20
  - **Inputs Needed from Other Sub‑Systems:** Must support signing bonuses as a distinct payroll component. Upon resignation, must automatically calculate resignation-related entitlements. In case of termination, the system must apply termination rules (e.g., severance pay).
  - **Downstream Sub‑Systems Depending on This Output:** Payroll Processing & Execution: Uses configured overtime multipliers and caps to calculate variable pay
  - **Key BRs (IDs):** Overtime calculations and time limits must follow the national law. The system must allow for multiple pay scales configurable by grade, department, or location. Must support multi-currency configurations.
- [ ] **1.5. System Administration, Security & Maintenance:** Implement/support this requirement exactly as described in the source row.
  - **User Stories Needed (IDs/titles):** REQ-PY-15, REQ-PY-16,REQ-PY-18
  - **Inputs Needed from Other Sub‑Systems:** System Admin: Responsible for monitoring system health, performance, and uptime, and performing regular system updates and backups
  - **Downstream Sub‑Systems Depending on This Output:** Payroll Processing & Execution: Relies on configured global settings (pay date, currency) to run accurately. System Admin/IT: Responsible for managing system backups and implementing fixes. Payroll Tracking, Transparency & ESS: Controls role-based access to sensitive pay data
  - **Key BRs (IDs):** All actions on sensitive data must be logged with user ID and timestamp. The system shall perform automated daily backups with recovery point objective (RPO) of 24 hours (NFR-12). Must enforce least privilege access. The system must allow modular updates (NFR-28).

### Payroll Execution
- [ ] **Create Employee Profile:** Implement/support this requirement exactly as described in the source row.
  - **User Stories Needed (IDs/titles):** US‑EP‑01, US‑EP‑03
  - **Inputs Needed from Other Sub‑Systems:** Auth: User session; Docs: file store
  - **Downstream Sub‑Systems Depending on This Output:** Payroll (salary calc), Access Control
  - **Key BRs (IDs):** BR‑EP‑2, BR‑EP‑1

## 3. Data & State Requirements

### Entities / Fields / Inputs Mentioned
- Organizational Structure (Job Grade/Band)
- Onboarding (Contract details)
- Offboarding (Severance rules/terms)
- Organizational Structure: Provides country/entity mapping for cross-country tax and statutory deduction rules. Legal/Policy Admin: Defines tax and social insurance laws/brackets.
- Employee Profile: Supplies salary basis, contract type, role type. Organizational Structure: Used to link pay scales by grade, department, or location.
- Time Management: Provides overtime definitions and rules for calculation methods (e.g., multipliers 1.25x, 1.5x, 2.0x)
- Must support signing bonuses as a distinct payroll component. Upon resignation, must automatically calculate resignation-related entitlements. In case of termination, the system must apply termination rules (e.g., severance pay).
- System Admin: Responsible for monitoring system health, performance, and uptime, and performing regular system updates and backups
- Auth: User session; Docs: file store

### Outputs / Downstream Integrations / Data Flow
- Payroll Processing & Execution: Uses the configured tax and insurance brackets to auto-apply statutory deductions
- Payroll Processing & Execution: Applies salary limits and appropriate calculation formulas based on pay type (e.g., hourly contracts link to Time Management)
- Payroll Processing & Execution: Applies rules for calculating allowances and enforcing payment caps.
- Payroll Processing & Execution: Uses configured overtime multipliers and caps to calculate variable pay
- Payroll Processing & Execution: Relies on configured global settings (pay date, currency) to run accurately. System Admin/IT: Responsible for managing system backups and implementing fixes. Payroll Tracking, Transparency & ESS: Controls role-based access to sensitive pay data
- Payroll (salary calc), Access Control

### IDs / Rules / Status Markers Detected
- BR, BR9, NFR-12, NFR-28, REQ-PY-1, REQ-PY-10, REQ-PY-12, REQ-PY-15, REQ-PY-16, REQ-PY-18, REQ-PY-19, REQ-PY-2, REQ-PY-20, REQ-PY-21, REQ-PY-22, REQ-PY-5, REQ-PY-7, US

## 4. Technical & Non-Functional Requirements

### Constraints and Business Rules Extracted
- BR 1, BR 9
- BR 10
- BR 1, BR 2
- BR9
- BR 5, BR 6
- BR 7, BR 8
- BR 3
- Must identify minimum salary brackets enforced by Local Labor Law. Must identify the payroll income taxes’ brackets. Must identify the social insurances’ brackets enforced through Social Insurance and Pensions Law. Must support multiple tax components (e.g., exemptions). Must support country-specific tax and statutory deduction rules. (
- The system must require an active employment contract. Must calculate base salary according to contract terms. Allows for multiple pay scales configurable by grade, department, or location. Must support multi-currency configurations.
- Overtime calculations and time limits must follow the national law. The system must allow for multiple pay scales configurable by grade, department, or location. Must support multi-currency configurations.
- All actions on sensitive data must be logged with user ID and timestamp. The system shall perform automated daily backups with recovery point objective (RPO) of 24 hours (NFR-12). Must enforce least privilege access. The system must allow modular updates (NFR-28).
- BR‑EP‑2, BR‑EP‑1

### UX / Edge Cases Explicitly or Strongly Implied by Source
- Approval/rejection paths must have clear status tracking and user feedback.
- Draft records must be visibly separated from published/approved records; editing restrictions apply where stated.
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
- Payroll requirement IDs are reused across sections in some files; namespace or rename IDs before creating tickets.
- Some payroll actions mention bank/payment status behavior without bank integration; confirm final payment lifecycle scope.

## 7. Complete Extracted Source Rows Appendix

| Row | Column A | Column B | Column C | Column D | Column E | Column F |
|---|---|---|---|---|---|---|
| 1 | Payroll Configuration & Policy Setup | Payroll Configuration & Policy Setup |  |  |  |  |
| 2 | Phase | Requirement Name | User Stories Needed (IDs/titles) | Inputs Needed from Other Sub‑Systems | Downstream Sub‑Systems Depending on This Output | Key BRs (IDs) |
| 3 | 1. Define structure | Payroll policies configuration (Create , Edit ,View) status :draft | REQ-PY-1 |  |  | BR 1, BR 9 |
| 4 | 1. Define structure | Pay grades(Grade,Salary bands) configuration : pay ranges for departments, (Create , Edit ,View) status :draft | REQ-PY-2 | Organizational Structure (Job Grade/Band) |  | BR 10 |
| 5 | 1. Define structure | Pay types configuration (Create , Edit ,View) status :draft | REQ-PY-5 |  |  | BR 1, BR 2 |
| 6 | 1. Define structure | Allowance configuration (Create , Edit ,View) status :draft | REQ-PY-7 |  |  | BR9 |
| 7 | 1. Define structure | Signing Bonses and Payroll initiation configuration (Create , Edit ,View) status :draft | REQ-PY-19 | Onboarding (Contract details) |  |  |
| 8 | 1. Define structure | Resignation and termination compensations and benefits and their terms configuration (Create , Edit ,View) status :draft | REQ-PY-20 | Offboarding (Severance rules/terms) |  |  |
| 9 | 2. Embed Compliance | Tax rules and laws (e.g., progressive tax rates, exemptions, threshold) configuration (Create ,View) status :draft? | REQ-PY-10 |  |  | BR 5, BR 6 |
| 10 | 2. Embed Compliance | Legal rules update when laws change (Edit) | REQ-PY-12 |  |  |  |
| 11 | 2. Embed Compliance | Insurance brackets configuration with defined salary ranges and contribution percentages for both employer and employee (Create , Edit ,View) status :draft | REQ-PY-21 |  |  | BR 7, BR 8 |
| 12 | 3. Configure system | Company-wide settings configuration (like pay dates, time zone, and currency) ( Create , Edit ,View) status :draft? | REQ-PY-15 |  |  | BR 3 |
| 13 | 3. Configure system | Back up data regularly | REQ-PY-16 |  |  |  |
| 14 | 4. Approve Configuration | Payroll System configuration approva/disapproval (Edit, Approve/Disapprove, delete) execluding insurance | REQ-PY-18 |  |  |  |
| 15 | 5. HR oversight | Review and update insurance brackets configuration (approve?,Edit, View, delete?) | REQ-PY-22 |  |  |  |
| 16 |  | 1.1. Statutory & Tax Compliance Definition | REQ-PY-10,REQ-PY-12, REQ-PY-21 REQ-PY-22 | Organizational Structure: Provides country/entity mapping for cross-country tax and statutory deduction rules. Legal/Policy Admin: Defines tax and social insurance laws/brackets. | Payroll Processing & Execution: Uses the configured tax and insurance brackets to auto-apply statutory deductions | Must identify minimum salary brackets enforced by Local Labor Law. Must identify the payroll income taxes’ brackets. Must identify the social insurances’ brackets enforced through Social Insurance and Pensions Law. Must support multiple tax components (e.g., exemptions). Must support country-specific tax and statutory deduction rules. ( |
| 17 |  | 1.2. Compensation Structure & Pay Grades | REQ-PY-2,REQ-PY-5, | Employee Profile: Supplies salary basis, contract type, role type. Organizational Structure: Used to link pay scales by grade, department, or location. | Payroll Processing & Execution: Applies salary limits and appropriate calculation formulas based on pay type (e.g., hourly contracts link to Time Management) | The system must require an active employment contract. Must calculate base salary according to contract terms. Allows for multiple pay scales configurable by grade, department, or location. Must support multi-currency configurations. |
| 18 |  | 1.3. Allowance, Deduction & Cap Rules | REQ-PY-1,REQ-PY-7, | Time Management: Provides overtime definitions and rules for calculation methods (e.g., multipliers 1.25x, 1.5x, 2.0x) | Payroll Processing & Execution: Applies rules for calculating allowances and enforcing payment caps. |  |
| 19 |  | 1.4. System Initiation & Offboarding Policy | REQ-PY-19,REQ-PY-20 | Must support signing bonuses as a distinct payroll component. Upon resignation, must automatically calculate resignation-related entitlements. In case of termination, the system must apply termination rules (e.g., severance pay). | Payroll Processing & Execution: Uses configured overtime multipliers and caps to calculate variable pay | Overtime calculations and time limits must follow the national law. The system must allow for multiple pay scales configurable by grade, department, or location. Must support multi-currency configurations. |
| 20 |  | 1.5. System Administration, Security & Maintenance | REQ-PY-15, REQ-PY-16,REQ-PY-18 | System Admin: Responsible for monitoring system health, performance, and uptime, and performing regular system updates and backups | Payroll Processing & Execution: Relies on configured global settings (pay date, currency) to run accurately. System Admin/IT: Responsible for managing system backups and implementing fixes. Payroll Tracking, Transparency & ESS: Controls role-based access to sensitive pay data | All actions on sensitive data must be logged with user ID and timestamp. The system shall perform automated daily backups with recovery point objective (RPO) of 24 hours (NFR-12). Must enforce least privilege access. The system must allow modular updates (NFR-28). |
| 21 |  | Payroll Execution |  |  |  |  |
| 22 |  | Requirement Name | User Stories Needed (IDs/titles) | Inputs Needed from Other Sub‑Systems | Downstream Sub‑Systems Depending on This Output | Key BRs (IDs) |
| 23 |  | Create Employee Profile | US‑EP‑01, US‑EP‑03 | Auth: User session; Docs: file store | Payroll (salary calc), Access Control | BR‑EP‑2, BR‑EP‑1 |
| 24 |  | Payroll tracking |  |  |  |  |
| 25 |  | Requirement Name | User Stories Needed (IDs/titles) | Inputs Needed from Other Sub‑Systems | Downstream Sub‑Systems Depending on This Output | Key BRs (IDs) |