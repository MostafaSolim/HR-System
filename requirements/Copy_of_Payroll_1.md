# Project Checklist — Copy of Payroll 1

> Generated from the uploaded HTML/spreadsheet export. CSS, boilerplate, and visual styling were ignored; table content was preserved as implementation requirements.

## 1. Project Overview & Scope
- **Core Objective:** Define and implement payroll configuration, payroll run execution, payslip tracking, disputes/claims, refunds, approvals, and compliance rules.
- **Target Audience/User Roles:** Employee, Finance Staff, Finance staff, Manager, New Hire, Payroll Manager, Payroll Specialist, System
- **Source Coverage:** 68 non-empty extracted table rows; 65 actionable requirement/action rows converted into checklist items.

## 2. Functional Requirements Checklist

### General Requirements
- [ ] **Payroll Configuration & Policy Setup:** Implement/support this requirement exactly as described in the source row.
- [ ] **Payroll policies configuration (Create , Edit ,View) status :draft:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Define structure
  - **User Stories Needed (IDs/titles):** REQ-PY-1
  - **Key BRs (IDs):** BR 1, BR 9
- [ ] **Pay grades(Position ,Salary= base Pay+ allowances) configuration : (Create , Edit ,View) status :draft:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Define structure
  - **User Stories Needed (IDs/titles):** REQ-PY-2
  - **Inputs Needed from Other Sub‑Systems:** Organizational Structure (Job Grade/Band)
  - **Key BRs (IDs):** BR 10, BR 31
- [ ] **Pay types configuration (Create , Edit ,View) status :draft:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Define structure
  - **User Stories Needed (IDs/titles):** REQ-PY-5
  - **Key BRs (IDs):** BR 1, BR 2
- [ ] **Allowance configuration (Create , Edit ,View) status :draft:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Define structure
  - **User Stories Needed (IDs/titles):** REQ-PY-7
  - **Key BRs (IDs):** BR9 ,BR 39
- [ ] **Signing Bonses and Payroll initiation configuration (Create , Edit ,View) status :draft:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Define structure
  - **User Stories Needed (IDs/titles):** REQ-PY-19
  - **Inputs Needed from Other Sub‑Systems:** Onboarding (Contract details)
  - **Key BRs (IDs):** BR 56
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
- [ ] **Different Insurance brackets configuration with defined salary ranges and contribution percentages for both employer and employee (Create , Edit ,View) status :draft:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 2. Embed Compliance
  - **User Stories Needed (IDs/titles):** REQ-PY-21
  - **Key BRs (IDs):** BR 7, BR 8, BR 31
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
- [ ] **Payroll Execution:** Implement/support this requirement exactly as described in the source row.
- [ ] **Signing bonus review (approve or reject):** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 0. Needed reviews/approvals before start of payroll initiation
  - **User Stories Needed (IDs/titles):** REQ-PY-28
  - **Key BRs (IDs):** BR 24
- [ ] **Signing bonus edit:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 0. Needed reviews/approvals before start of payroll initiation
  - **User Stories Needed (IDs/titles):** REQ-PY-29
  - **Key BRs (IDs):** BR 25
- [ ] **Termination and Resignation benefits review/ (approve or reject):** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 0. Needed reviews/approvals before start of payroll initiation
  - **User Stories Needed (IDs/titles):** REQ-PY-31
  - **Key BRs (IDs):** BR 26
- [ ] **Termination and Resignation benefits edit:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 0. Needed reviews/approvals before start of payroll initiation
  - **User Stories Needed (IDs/titles):** REQ-PY-32
  - **Key BRs (IDs):** BR 27
- [ ] **Review Payroll period ( Approve or Reject):** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Intiate Run => goal: draft version of payroll
  - **User Stories Needed (IDs/titles):** REQ-PY-24
- [ ] **Edit payroll initiation (period) if rejected:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Intiate Run => goal: draft version of payroll
  - **User Stories Needed (IDs/titles):** REQ-PY-26
- [ ] **Start Automatic processing of payroll initiation:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Intiate Run => goal: draft version of payroll
  - **User Stories Needed (IDs/titles):** REQ-PY-23
- [ ] **1.1. Payroll Draft Generation:** Implement/support this requirement exactly as described in the source row.
  - **User Stories Needed (IDs/titles):** REQ-PY-1
  - **Key BRs (IDs):** BR 64,BR 63,BR 66, BR 36, BR 31, BR 2, BR 46
- [ ] **Check Hr Events (new hire, termination):** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1.1.A. Fetch employees and check for Hr Events (new, terminated), refunds
  - **User Stories Needed (IDs/titles):** REQ-PY-2
  - **Key BRs (IDs):** BR 56
- [ ] **Auto processes signing bonus in case of new hire:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1.1.A. Fetch employees and check for Hr Events (new, terminated), refunds
  - **User Stories Needed (IDs/titles):** REQ-PY-27
  - **Inputs Needed from Other Sub‑Systems:** Onboarding (Bonus flag/value)
  - **Key BRs (IDs):** BR 28, BR 24
- [ ] **Auto process resignation and termination benefits:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1.1.A. Fetch employees and check for Hr Events (new, terminated), refunds
  - **User Stories Needed (IDs/titles):** REQ-PY-30
  - **Inputs Needed from Other Sub‑Systems:** Offboarding (Resignation status)
  - **Key BRs (IDs):** BR 29, BR 31
- [ ] **Deductions calculations (taxes, insurance) = Net salary:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1.1.B Salary calculations (Gross to Net) Gross based on PayGrade
  - **User Stories Needed (IDs/titles):** REQ-PY-3
  - **Key BRs (IDs):** BR 11, BR 34
- [ ] **Salary calculation (Net - Penalties:(missing working hours/ days) ):** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1.1.B Salary calculations (Gross to Net) Gross based on PayGrade
  - **User Stories Needed (IDs/titles):** need all previos
  - **Inputs Needed from Other Sub‑Systems:** Time Management (Working hours/OT); Leaves (Paid/Unpaid leave)
  - **Key BRs (IDs):** BR 1, BR 3, BR 9, BR 20, BR 60, BR 35 , BR 31, BR 34
- [ ] **Darft generatation:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1.1.C Payroll Draft file
  - **User Stories Needed (IDs/titles):** REQ-PY-4
  - **Key BRs (IDs):** BR 9
- [ ] **Flag irregularities (e.g., sudden salary spikes, missing bank accounts, negative net pay):** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 2. Exceptions => goal : payroll becomes under review
  - **User Stories Needed (IDs/titles):** REQ-PY-5
- [ ] **Payroll specialist Review system-generated payroll results in a preview dashboard:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 3. Review and Approval for each under review payroll => goal freeze
  - **User Stories Needed (IDs/titles):** REQ-PY-6
- [ ] **Mnagaer and finance (approval need) send for approval (publish it from their side):** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 3. Review and Approval for each under review payroll => goal freeze
  - **User Stories Needed (IDs/titles):** REQ-PY-12
  - **Key BRs (IDs):** BR 30
- [ ] **Payroll Manager Review payroll draft & view , Resolve escalated irregularities:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 3. Review and Approval for each under review payroll => goal freeze
  - **User Stories Needed (IDs/titles):** REQ-PY-20
- [ ] **Payroll Manger Approval before distribution approval:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 3. Review and Approval for each under review payroll => goal freeze
  - **User Stories Needed (IDs/titles):** REQ-PY-22
- [ ] **Finance staff Approvall payroll distribution:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 3. Review and Approval for each under review payroll => goal freeze
  - **User Stories Needed (IDs/titles):** REQ-PY-15
  - **Key BRs (IDs):** BR 18
- [ ] **Payroll Manager view, lock and freeaze finalized payroll:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 3. Review and Approval for each under review payroll => goal freeze
  - **User Stories Needed (IDs/titles):** REQ-PY-7
- [ ] **Payroll Manager unfreeze payrolls after entering the reason:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 3. Review and Approval for each under review payroll => goal freeze
  - **User Stories Needed (IDs/titles):** REQ-PY-19
- [ ] **Payroll specialist issue employee payslips automatically after (REQ-PY-15&7) so payment status becomes paid:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 4. Payslips Generation
  - **User Stories Needed (IDs/titles):** REQ-PY-8
  - **Key BRs (IDs):** BR 17
- [ ] **Payroll tracking:** Implement/support this requirement exactly as described in the source row.
- [ ] **view and download his/her payslip online:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Employee Self-service
  - **User Stories Needed (IDs/titles):** REQ-PY-1
  - **Key BRs (IDs):** BR 17
- [ ] **View status and details of his/her payslips:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Employee Self-service
  - **User Stories Needed (IDs/titles):** REQ-PY-2
- [ ] **View my base salary according to my employment contract (full-time, part-time.):** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Employee Self-service
  - **User Stories Needed (IDs/titles):** REQ-PY-3
  - **Inputs Needed from Other Sub‑Systems:** Employee Profile (Contract/Job info)
  - **Key BRs (IDs):** BR 2
- [ ] **View compensation for unused leave days:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Employee Self-service
  - **User Stories Needed (IDs/titles):** REQ-PY-5
  - **Inputs Needed from Other Sub‑Systems:** Leaves (Encashment calculation)
- [ ] **View transportation or commuting compensation:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Employee Self-service
  - **User Stories Needed (IDs/titles):** REQ-PY-7
- [ ] **View detailed tax deductions (income tax, social contributions, etc.) along with the law or rule applied:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Employee Self-service
  - **User Stories Needed (IDs/titles):** REQ-PY-8
  - **Key BRs (IDs):** BR 5, BR 6
- [ ] **View insurance deductions (health, pension, unemployment, etc.) itemized:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Employee Self-service
  - **User Stories Needed (IDs/titles):** REQ-PY-9
- [ ] **View any salary deductions due to misconduct or unapproved absenteeism (missing days):** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Employee Self-service
  - **User Stories Needed (IDs/titles):** REQ-PY-10
  - **Inputs Needed from Other Sub‑Systems:** Time Management (Absenteeism records)
- [ ] **View deductions for unpaid leave day:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Employee Self-service
  - **User Stories Needed (IDs/titles):** REQ-PY-11
  - **Inputs Needed from Other Sub‑Systems:** Leaves (Unpaid leave status)
  - **Key BRs (IDs):** BR 11
- [ ] **View salary history:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Employee Self-service
  - **User Stories Needed (IDs/titles):** REQ-PY-13
- [ ] **View employer contributions (insurance, pension, allowances):** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Employee Self-service
  - **User Stories Needed (IDs/titles):** REQ-PY-14
- [ ] **Download tax documents:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Employee Self-service
  - **User Stories Needed (IDs/titles):** REQ-PY-15
- [ ] **Dispute payroll errors (like over-deductions or missing bonuses by selecting payslip:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Employee Self-service
  - **User Stories Needed (IDs/titles):** REQ-PY-16
- [ ] **Submit expense reimbursement claims:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Employee Self-service
  - **User Stories Needed (IDs/titles):** REQ-PY-17
- [ ] **Track the approval and payment status of my claims, disputes:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 1. Employee Self-service
  - **User Stories Needed (IDs/titles):** REQ-PY-18
- [ ] **Generate payroll reports by department:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 2. Operational Reports
  - **User Stories Needed (IDs/titles):** REQ-PY-38
  - **Inputs Needed from Other Sub‑Systems:** Organizational Structure (Cost Center/Entity)
  - **Key BRs (IDs):** BR 23
- [ ] **Generate month-end and year-end payroll summaries:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 2. Operational Reports
  - **User Stories Needed (IDs/titles):** REQ-PY-29
  - **Key BRs (IDs):** BR 23
- [ ] **Generate reports about taxes, insurance contributions, and benefits,:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 2. Operational Reports
  - **User Stories Needed (IDs/titles):** REQ-PY-25
  - **Key BRs (IDs):** BR 23
- [ ] **Payroll Specialist view , Approve/Reject Disputes:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 3. Disputes and claim approval/ rejection
  - **User Stories Needed (IDs/titles):** REQ-PY-39
- [ ] **Payroll manager confrim on Dispute Approval:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 3. Disputes and claim approval/ rejection
  - **User Stories Needed (IDs/titles):** REQ-PY-40
- [ ] **Finance staff get notified with approved Dispute and can view them:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 3. Disputes and claim approval/ rejection
  - **User Stories Needed (IDs/titles):** REQ-PY-41
- [ ] **Payroll Specialist view , Approve/Reject Expense claims:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 3. Disputes and claim approval/ rejection
  - **User Stories Needed (IDs/titles):** REQ-PY-42
- [ ] **Payroll manager confrim on Expense claims Approval:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 3. Disputes and claim approval/ rejection
  - **User Stories Needed (IDs/titles):** REQ-PY-43
- [ ] **Finance staff get notified with approved Expense claims and can view them:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 3. Disputes and claim approval/ rejection
  - **User Stories Needed (IDs/titles):** REQ-PY-44
- [ ] **Finance staff generate refund fo Disputes on approval:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 4. Refund Process
  - **User Stories Needed (IDs/titles):** REQ-PY-45
- [ ] **Finance staff generate refund for expense claims on approval:** Implement/support this requirement exactly as described in the source row.
  - **Phase:** 4. Refund Process
  - **User Stories Needed (IDs/titles):** REQ-PY-46

## 3. Data & State Requirements

### Entities / Fields / Inputs Mentioned
- Organizational Structure (Job Grade/Band)
- Onboarding (Contract details)
- Offboarding (Severance rules/terms)
- Onboarding (Bonus flag/value)
- Offboarding (Resignation status)
- Time Management (Working hours/OT); Leaves (Paid/Unpaid leave)
- Employee Profile (Contract/Job info)
- Leaves (Encashment calculation)
- Time Management (Absenteeism records)
- Leaves (Unpaid leave status)
- Organizational Structure (Cost Center/Entity)

### Outputs / Downstream Integrations / Data Flow
- No explicit downstream outputs were listed beyond the requirement/action rows.

### IDs / Rules / Status Markers Detected
- BR, BR9, REQ-PY-1, REQ-PY-10, REQ-PY-11, REQ-PY-12, REQ-PY-13, REQ-PY-14, REQ-PY-15, REQ-PY-16, REQ-PY-17, REQ-PY-18, REQ-PY-19, REQ-PY-2, REQ-PY-20, REQ-PY-21, REQ-PY-22, REQ-PY-23, REQ-PY-24, REQ-PY-25, REQ-PY-26, REQ-PY-27, REQ-PY-28, REQ-PY-29, REQ-PY-3, REQ-PY-30, REQ-PY-31, REQ-PY-32, REQ-PY-38, REQ-PY-39, REQ-PY-4, REQ-PY-40, REQ-PY-41, REQ-PY-42, REQ-PY-43, REQ-PY-44, REQ-PY-45, REQ-PY-46, REQ-PY-5, REQ-PY-6, REQ-PY-7, REQ-PY-8, REQ-PY-9

## 4. Technical & Non-Functional Requirements

### Constraints and Business Rules Extracted
- BR 1, BR 9
- BR 10, BR 31
- BR 1, BR 2
- BR9 ,BR 39
- BR 56
- BR 5, BR 6
- BR 7, BR 8, BR 31
- BR 3
- BR 24
- BR 25
- BR 26
- BR 27
- BR 64,BR 63,BR 66, BR 36, BR 31, BR 2, BR 46
- BR 28, BR 24
- BR 29, BR 31
- BR 11, BR 34
- BR 1, BR 3, BR 9, BR 20, BR 60, BR 35 , BR 31, BR 34
- BR 9
- BR 30
- BR 18
- BR 17
- BR 2
- BR 11
- BR 23

### UX / Edge Cases Explicitly or Strongly Implied by Source
- Approval/rejection paths must have clear status tracking and user feedback.
- Draft records must be visibly separated from published/approved records; editing restrictions apply where stated.
- Escalation logic must handle pending approvals before cutoffs/deadlines where mentioned.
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
| 1 | Payroll Configuration & Policy Setup | Payroll Configuration & Policy Setup | Payroll Configuration & Policy Setup | Payroll Configuration & Policy Setup | Payroll Configuration & Policy Setup | Payroll Configuration & Policy Setup |
| 2 | Phase | Requirement Name | User Stories Needed (IDs/titles) | Inputs Needed from Other Sub‑Systems | Downstream Sub‑Systems Depending on This Output | Key BRs (IDs) |
| 3 | 1. Define structure | Payroll policies configuration (Create , Edit ,View) status :draft | REQ-PY-1 |  |  | BR 1, BR 9 |
| 4 | 1. Define structure | Pay grades(Position ,Salary= base Pay+ allowances) configuration : (Create , Edit ,View) status :draft | REQ-PY-2 | Organizational Structure (Job Grade/Band) |  | BR 10, BR 31 |
| 5 | 1. Define structure | Pay types configuration (Create , Edit ,View) status :draft | REQ-PY-5 |  |  | BR 1, BR 2 |
| 6 | 1. Define structure | Allowance configuration (Create , Edit ,View) status :draft | REQ-PY-7 |  |  | BR9 ,BR 39 |
| 7 | 1. Define structure | Signing Bonses and Payroll initiation configuration (Create , Edit ,View) status :draft | REQ-PY-19 | Onboarding (Contract details) |  | BR 56 |
| 8 | 1. Define structure | Resignation and termination compensations and benefits and their terms configuration (Create , Edit ,View) status :draft | REQ-PY-20 | Offboarding (Severance rules/terms) |  |  |
| 9 | 2. Embed Compliance | Tax rules and laws (e.g., progressive tax rates, exemptions, threshold) configuration (Create ,View) status :draft? | REQ-PY-10 |  |  | BR 5, BR 6 |
| 10 | 2. Embed Compliance | Legal rules update when laws change (Edit) | REQ-PY-12 |  |  |  |
| 11 | 2. Embed Compliance | Different Insurance brackets configuration with defined salary ranges and contribution percentages for both employer and employee (Create , Edit ,View) status :draft | REQ-PY-21 |  |  | BR 7, BR 8, BR 31 |
| 12 | 3. Configure system | Company-wide settings configuration (like pay dates, time zone, and currency) ( Create , Edit ,View) status :draft? | REQ-PY-15 |  |  | BR 3 |
| 13 | 3. Configure system | Back up data regularly | REQ-PY-16 |  |  |  |
| 14 | 4. Approve Configuration | Payroll System configuration approva/disapproval (Edit, Approve/Disapprove, delete) execluding insurance | REQ-PY-18 |  |  |  |
| 15 | 5. HR oversight | Review and update insurance brackets configuration (approve?,Edit, View, delete?) | REQ-PY-22 |  |  |  |
| 16 | Payroll Execution | Payroll Execution | Payroll Execution | Payroll Execution | Payroll Execution | Payroll Execution |
| 17 | Phase | Requirement Name | User Stories Needed (IDs/titles) | Inputs Needed from Other Sub‑Systems | Downstream Sub‑Systems Depending on This Output | Key BRs (IDs) |
| 18 | 0. Needed reviews/approvals before start of payroll initiation | Signing bonus review (approve or reject) | REQ-PY-28 |  |  | BR 24 |
| 19 | 0. Needed reviews/approvals before start of payroll initiation | Signing bonus edit | REQ-PY-29 |  |  | BR 25 |
| 20 | 0. Needed reviews/approvals before start of payroll initiation | Termination and Resignation benefits review/ (approve or reject) | REQ-PY-31 |  |  | BR 26 |
| 21 | 0. Needed reviews/approvals before start of payroll initiation | Termination and Resignation benefits edit | REQ-PY-32 |  |  | BR 27 |
| 22 | 1. Intiate Run => goal: draft version of payroll | Review Payroll period ( Approve or Reject) | REQ-PY-24 |  |  |  |
| 23 | 1. Intiate Run => goal: draft version of payroll | Edit payroll initiation (period) if rejected | REQ-PY-26 |  |  |  |
| 24 | 1. Intiate Run => goal: draft version of payroll | Start Automatic processing of payroll initiation | REQ-PY-23 |  |  |  |
| 25 | 1.1. Payroll Draft Generation | 1.1. Payroll Draft Generation | REQ-PY-1 |  |  | BR 64,BR 63,BR 66, BR 36, BR 31, BR 2, BR 46 |
| 26 | 1.1.A. Fetch employees and check for Hr Events (new, terminated), refunds | Check Hr Events (new hire, termination) | REQ-PY-2 |  |  | BR 56 |
| 27 | 1.1.A. Fetch employees and check for Hr Events (new, terminated), refunds | Auto processes signing bonus in case of new hire | REQ-PY-27 | Onboarding (Bonus flag/value) |  | BR 28, BR 24 |
| 28 | 1.1.A. Fetch employees and check for Hr Events (new, terminated), refunds | Auto process resignation and termination benefits | REQ-PY-30 | Offboarding (Resignation status) |  | BR 29, BR 31 |
| 29 | 1.1.B Salary calculations (Gross to Net) Gross based on PayGrade | Deductions calculations (taxes, insurance) = Net salary | REQ-PY-3 |  |  | BR 11, BR 34 |
| 30 | 1.1.B Salary calculations (Gross to Net) Gross based on PayGrade | Salary calculation (Net - Penalties:(missing working hours/ days) ) | need all previos | Time Management (Working hours/OT); Leaves (Paid/Unpaid leave) |  | BR 1, BR 3, BR 9, BR 20, BR 60, BR 35 , BR 31, BR 34 |
| 31 | 1.1.C Payroll Draft file | Darft generatation | REQ-PY-4 |  |  | BR 9 |
| 32 | 2. Exceptions => goal : payroll becomes under review | Flag irregularities (e.g., sudden salary spikes, missing bank accounts, negative net pay) | REQ-PY-5 |  |  |  |
| 33 | 3. Review and Approval for each under review payroll => goal freeze | Payroll specialist Review system-generated payroll results in a preview dashboard | REQ-PY-6 |  |  |  |
| 34 | 3. Review and Approval for each under review payroll => goal freeze | Mnagaer and finance (approval need) send for approval (publish it from their side) | REQ-PY-12 |  |  | BR 30 |
| 35 | 3. Review and Approval for each under review payroll => goal freeze | Payroll Manager Review payroll draft & view , Resolve escalated irregularities | REQ-PY-20 |  |  |  |
| 36 | 3. Review and Approval for each under review payroll => goal freeze | Payroll Manger Approval before distribution approval | REQ-PY-22 |  |  |  |
| 37 | 3. Review and Approval for each under review payroll => goal freeze | Finance staff Approvall payroll distribution | REQ-PY-15 |  |  | BR 18 |
| 38 | 3. Review and Approval for each under review payroll => goal freeze | Payroll Manager view, lock and freeaze finalized payroll | REQ-PY-7 |  |  |  |
| 39 | 3. Review and Approval for each under review payroll => goal freeze | Payroll Manager unfreeze payrolls after entering the reason | REQ-PY-19 |  |  |  |
| 40 | 4. Payslips Generation | Payroll specialist issue employee payslips automatically after (REQ-PY-15&7) so payment status becomes paid | REQ-PY-8 |  |  | BR 17 |
| 41 | Payroll tracking | Payroll tracking | Payroll tracking | Payroll tracking | Payroll tracking | Payroll tracking |
| 42 | Phase | Requirement Name | User Stories Needed (IDs/titles) | Inputs Needed from Other Sub‑Systems | Downstream Sub‑Systems Depending on This Output | Key BRs (IDs) |
| 43 | 1. Employee Self-service | view and download his/her payslip online | REQ-PY-1 |  |  | BR 17 |
| 44 | 1. Employee Self-service | View status and details of his/her payslips | REQ-PY-2 |  |  |  |
| 45 | 1. Employee Self-service | View my base salary according to my employment contract (full-time, part-time.) | REQ-PY-3 | Employee Profile (Contract/Job info) |  | BR 2 |
| 46 | 1. Employee Self-service | View compensation for unused leave days | REQ-PY-5 | Leaves (Encashment calculation) |  |  |
| 47 | 1. Employee Self-service | View transportation or commuting compensation | REQ-PY-7 |  |  |  |
| 48 | 1. Employee Self-service | View detailed tax deductions (income tax, social contributions, etc.) along with the law or rule applied | REQ-PY-8 |  |  | BR 5, BR 6 |
| 49 | 1. Employee Self-service | View insurance deductions (health, pension, unemployment, etc.) itemized | REQ-PY-9 |  |  |  |
| 50 | 1. Employee Self-service | View any salary deductions due to misconduct or unapproved absenteeism (missing days) | REQ-PY-10 | Time Management (Absenteeism records) |  |  |
| 51 | 1. Employee Self-service | View deductions for unpaid leave day | REQ-PY-11 | Leaves (Unpaid leave status) |  | BR 11 |
| 52 | 1. Employee Self-service | View salary history | REQ-PY-13 |  |  |  |
| 53 | 1. Employee Self-service | View employer contributions (insurance, pension, allowances) | REQ-PY-14 |  |  |  |
| 54 | 1. Employee Self-service | Download tax documents | REQ-PY-15 |  |  |  |
| 55 | 1. Employee Self-service | Dispute payroll errors (like over-deductions or missing bonuses by selecting payslip | REQ-PY-16 |  |  |  |
| 56 | 1. Employee Self-service | Submit expense reimbursement claims | REQ-PY-17 |  |  |  |
| 57 | 1. Employee Self-service | Track the approval and payment status of my claims, disputes | REQ-PY-18 |  |  |  |
| 58 | 2. Operational Reports | Generate payroll reports by department | REQ-PY-38 | Organizational Structure (Cost Center/Entity) |  | BR 23 |
| 59 | 2. Operational Reports | Generate month-end and year-end payroll summaries | REQ-PY-29 |  |  | BR 23 |
| 60 | 2. Operational Reports | Generate reports about taxes, insurance contributions, and benefits, | REQ-PY-25 |  |  | BR 23 |
| 61 | 3. Disputes and claim approval/ rejection | Payroll Specialist view , Approve/Reject Disputes | REQ-PY-39 |  |  |  |
| 62 | 3. Disputes and claim approval/ rejection | Payroll manager confrim on Dispute Approval | REQ-PY-40 |  |  |  |
| 63 | 3. Disputes and claim approval/ rejection | Finance staff get notified with approved Dispute and can view them | REQ-PY-41 |  |  |  |
| 64 | 3. Disputes and claim approval/ rejection | Payroll Specialist view , Approve/Reject Expense claims | REQ-PY-42 |  |  |  |
| 65 | 3. Disputes and claim approval/ rejection | Payroll manager confrim on Expense claims Approval | REQ-PY-43 |  |  |  |
| 66 | 3. Disputes and claim approval/ rejection | Finance staff get notified with approved Expense claims and can view them | REQ-PY-44 |  |  |  |
| 67 | 4. Refund Process | Finance staff generate refund fo Disputes on approval | REQ-PY-45 |  |  |  |
| 68 | 4. Refund Process | Finance staff generate refund for expense claims on approval | REQ-PY-46 |  |  |  |