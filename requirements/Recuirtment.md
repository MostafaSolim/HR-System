# Project Checklist — Recuirtment

> Generated from the uploaded HTML/spreadsheet export. CSS, boilerplate, and visual styling were ignored; table content was preserved as implementation requirements.

## 1. Project Overview & Scope
- **Core Objective:** Manage recruitment, onboarding, and offboarding flows from job posting and candidate tracking through signed offers, employee setup, clearance, and final settlement.
- **Target Audience/User Roles:** Candidate, Employee, HR Employee, HR Employee/HR Manager, HR Manager, Line Manager, Manager, New Hire, System, System Admin
- **Source Coverage:** 101 non-empty extracted table rows; 65 actionable requirement/action rows converted into checklist items.

## 2. Functional Requirements Checklist

### General Requirements
- [ ] **Job Design & Posting:** Implement/support this requirement exactly as described in the source row.
  - **Recruitment Process:** Recruitment Process
  - **User Stories Needed (IDs/titles):** REC-003
  - **User Stories Needed (IDs/titles):** As an HR Manager, I want to define standardized job description templates, so that postings are consistent. Each job requisition must include Job details (title, department, location, openings) and Qualifications and skills needed.
  - **Inputs Needed from Other Sub‑Systems:** Organizational Structure (OS) (Jobs/Positions)
  - **Downstream Sub‑Systems Depending on This Output:** Recruitment (Job Posting)
  - **Key BRs (IDs):** BR 2
  - **Key BRs:** Each job requisition must include Job details (title, department, location, openings) and Qualifications and skills needed.
- [ ] **Job Design & Posting:** Implement/support this requirement exactly as described in the source row.
  - **Recruitment Process:** Recruitment Process
  - **User Stories Needed (IDs/titles):** REC-004
  - **User Stories Needed (IDs/titles):** As an HR Manager, I want to be able to establish hiring processes templates so that the system can automatically update progress percentage. Each application must be tracked through defined stages (e.g., Screening, Shortlisting, Interview, Offer, Hired).
  - **Inputs Needed from Other Sub‑Systems:** None (System Configuration)
  - **Downstream Sub‑Systems Depending on This Output:** Recruitment (Candidate Tracking)
  - **Key BRs (IDs):** BR 9
  - **Key BRs:** Each application must be tracked through defined stages (e.g., Screening, Shortlisting, Interview, Offer, Hired).
- [ ] **Job Design & Posting:** Implement/support this requirement exactly as described in the source row.
  - **Recruitment Process:** Recruitment Process
  - **User Stories Needed (IDs/titles):** REC-023
  - **User Stories Needed (IDs/titles):** As a HR Employee, I want to preview and publish jobs on the company careers page with employer-brand content, so openings look professional.
  - **Downstream Sub‑Systems Depending on This Output:** External Careers Page
  - **Key BRs (IDs):** BR 6
  - **Key BRs:** The system must allow automatic posting of approved requisitions to internal and external career sites.
- [ ] **Candidate App. & Comm.:** Implement/support this requirement exactly as described in the source row.
  - **Recruitment Process:** Recruitment Process
  - **User Stories Needed (IDs/titles):** REC-007
  - **User Stories Needed (IDs/titles):** As a Candidate, I want to upload my CV and apply for positions, so that I can be considered for opportunities.
  - **Inputs Needed from Other Sub‑Systems:** Candidate CVs/Documents
  - **Downstream Sub‑Systems Depending on This Output:** Recruitment (Talent Pool)
  - **Key BRs (IDs):** BR 12
  - **Key BRs:** The system must support the storage/upload of applications with resumes, which creates the organization's talent pool.
- [ ] **Candidate App. & Comm.:** Implement/support this requirement exactly as described in the source row.
  - **Recruitment Process:** Recruitment Process
  - **User Stories Needed (IDs/titles):** REC-017
  - **User Stories Needed (IDs/titles):** As a Candidate, I want to receive updates about my application status, so that I know where I stand.
  - **Inputs Needed from Other Sub‑Systems:** Recruitment (Candidate Status Tracking)
  - **Downstream Sub‑Systems Depending on This Output:** Candidate Self-Service Portal
  - **Key BRs (IDs):** BR 27, BR 36
  - **Key BRs:** Candidate Status Tracking must be easily visualized and up-to-date in real-time. The system must send automated alerts/emails to candidates regarding status updates.
- [ ] **Candidate App. & Comm.:** Implement/support this requirement exactly as described in the source row.
  - **Recruitment Process:** Recruitment Process
  - **User Stories Needed (IDs/titles):** REC-022
  - **User Stories Needed (IDs/titles):** As a HR Employee, I want automated rejection notifications and templates, so candidates are informed respectfully and consistently.
  - **Inputs Needed from Other Sub‑Systems:** Recruitment (Rejection Reason/Template)
  - **Downstream Sub‑Systems Depending on This Output:** External Communication (Candidate Email)
  - **Key BRs (IDs):** BR 36, BR 37
  - **Key BRs:** The system must support email templates for communication (e.g., rejection). Communication logs must be stored in the applicant profile.
- [ ] **Candidate Tracking & Eval.:** Implement/support this requirement exactly as described in the source row.
  - **Recruitment Process:** Recruitment Process
  - **User Stories Needed (IDs/titles):** REC-008
  - **User Stories Needed (IDs/titles):** As a HR Employee, I want to track candidates through each stage of the hiring process, so that I can manage progress.
  - **Inputs Needed from Other Sub‑Systems:** Hiring Process Template (REC-004)
  - **Downstream Sub‑Systems Depending on This Output:** Recruitment (Status Tracking)
  - **Key BRs (IDs):** BR 9, BR 11
  - **Key BRs:** Applications must be tracked through defined stages. Recruiters and hiring managers must be notified of status changes via alerts or workflow emails.
- [ ] **Candidate Tracking & Eval.:** Implement/support this requirement exactly as described in the source row.
  - **Recruitment Process:** Recruitment Process
  - **User Stories Needed (IDs/titles):** REC-010
  - **User Stories Needed (IDs/titles):** As a HR Employee, I want to schedule and manage interview invitations, so that candidates are engaged efficiently.
  - **Inputs Needed from Other Sub‑Systems:** Time Management (TM), Email/Calendar systems
  - **Downstream Sub‑Systems Depending on This Output:** Notifications (N)
  - **Key BRs (IDs):** BR 19(a, c, d)
  - **Key BRs:** Recruiters must be able to schedule interviews by selecting time slots, panel members, and modes. Interviewers must receive automatic calendar invites, and candidates must be notified automatically.
- [ ] **Candidate Tracking & Eval.:** Implement/support this requirement exactly as described in the source row.
  - **Recruitment Process:** Recruitment Process
  - **User Stories Needed (IDs/titles):** REC-011
  - **User Stories Needed (IDs/titles):** As an HR Employee, I want to be able to provide feedback/interview score for scheduled interviews for filtration. Recruiters must be able to schedule interviews by selecting time slots, panel members, and modes. Interviewers must receive automatic calendar invites, and candidates must be notified automatically.
  - **Inputs Needed from Other Sub‑Systems:** Interview panel feedback/scores
  - **Downstream Sub‑Systems Depending on This Output:** Recruitment (Applicant Scoring)
  - **Key BRs (IDs):** BR 10, BR 22
  - **Key BRs:** The system must allow adding comments and ratings at each stage. Feedback at each stage must be submitted by the panel/interviewers to ensure accuracy.
- [ ] **Candidate Tracking & Eval.:** Implement/support this requirement exactly as described in the source row.
  - **Recruitment Process:** Recruitment Process
  - **User Stories Needed (IDs/titles):** REC-020
  - **User Stories Needed (IDs/titles):** As an HR Employee, I want structured assessment and scoring forms per role, so evaluations are consistent and auditable.
  - **Inputs Needed from Other Sub‑Systems:** Evaluation Criteria (REC-015)
  - **Downstream Sub‑Systems Depending on This Output:** Recruitment (Applicant Scoring)
  - **Key BRs (IDs):** BR 21, BR 23
  - **Key BRs:** Criteria used in interview assessment are pre-set and agreed upon. The system needs to allow/house the multiple assessment tools to be used.
- [ ] **Candidate Tracking & Eval.:** Implement/support this requirement exactly as described in the source row.
  - **Recruitment Process:** Recruitment Process
  - **User Stories Needed (IDs/titles):** REC-021
  - **User Stories Needed (IDs/titles):** As a HR Employee, I want to coordinate interview panels (members, availability, scoring), so scheduling and feedback collection are centralized.
  - **Inputs Needed from Other Sub‑Systems:** Calendar/Time Management (Availability)
  - **Downstream Sub‑Systems Depending on This Output:** Recruitment (Interview Scheduling/Feedback)
  - **Key BRs (IDs):** BR 19(a, b), BR 20
  - **Key BRs:** Interview scheduling requires selecting panel members. Panels need to possess the knowledge and/or training to conduct the needed interviews/selection tests.
- [ ] **Candidate Tracking & Eval.:** Implement/support this requirement exactly as described in the source row.
  - **Recruitment Process:** Recruitment Process
  - **User Stories Needed (IDs/titles):** REC-030
  - **User Stories Needed (IDs/titles):** As a HR Employee, I want to be able to tag candidates as referrals in order to give them a higher chance of having an earlier interview.
  - **Inputs Needed from Other Sub‑Systems:** Candidate data, Referral source info
  - **Downstream Sub‑Systems Depending on This Output:** Recruitment
  - **Key BRs (IDs):** BR 14, BR 25
  - **Key BRs:** Electronic screening includes rule-based filters. Tie-Breaking Rules should be predetermined and could be based on Internal candidate preference.
- [ ] **Recruitment Analytics:** Implement/support this requirement exactly as described in the source row.
  - **Recruitment Process:** Recruitment Process
  - **User Stories Needed (IDs/titles):** REC-009
  - **User Stories Needed (IDs/titles):** As an HR Manager, I want to monitor recruitment progress across all open positions, so that I stay informed.
  - **Inputs Needed from Other Sub‑Systems:** Recruitment data (REC-008)
  - **Downstream Sub‑Systems Depending on This Output:** Recruitment
  - **Key BRs (IDs):** BR 33
  - **Key BRs:** Multiple reports could be generated like time-to-hire and source effectiveness.
- [ ] **Compliance & B. Checks:** Implement/support this requirement exactly as described in the source row.
  - **Recruitment Process:** Recruitment Process
  - **User Stories Needed (IDs/titles):** REC-028
  - **User Stories Needed (IDs/titles):** As a Candidate, I want to give consent for personal-data processing and background checks, so the system remains compliant with privacy laws.
  - **Inputs Needed from Other Sub‑Systems:** None (Candidate input)
  - **Downstream Sub‑Systems Depending on This Output:** Recruitment
  - **Key BRs (IDs):** BR 28, NFR-33
  - **Key BRs:** Storing the talent pool needs to be authorized by applicants in the early stages of the recruitment process. All data handling must comply with GDPR and labor laws.
- [ ] **Offers & Hiring Decisions:** Implement/support this requirement exactly as described in the source row.
  - **Recruitment Process:** Recruitment Process
  - **User Stories Needed (IDs/titles):** REC-014
  - **User Stories Needed (IDs/titles):** As an HR Manager, I want to manage job offers and approvals, so that candidates can be hired smoothly.
  - **Inputs Needed from Other Sub‑Systems:** Financial Approval (REC-027)
  - **Downstream Sub‑Systems Depending on This Output:** Onboarding
  - **Key BRs (IDs):** BR 26(b, c)
  - **Key BRs:** The system must support securing related parties’ approval before sending out the offer. Once candidate acceptance is received, the next module (Onboarding) should be triggered.
- [ ] **Offers & Hiring Decisions:** Implement/support this requirement exactly as described in the source row.
  - **Recruitment Process:** Recruitment Process
  - **User Stories Needed (IDs/titles):** REC-018
  - **User Stories Needed (IDs/titles):** As a HR Employee/HR Manager, I want to generate, send and collect electronically signed offer letters, so candidates can accept offers quickly and legally.
  - **Inputs Needed from Other Sub‑Systems:** Offer template, Candidate signature data
  - **Downstream Sub‑Systems Depending on This Output:** Onboarding
  - **Key BRs (IDs):** BR 26(a, d), BR 37
  - **Key BRs:** The system supports issuing an offer letter which needs to be customizable and editable (e.g., include compensation/benefits). Communication logs must be stored.
- [ ] **Offers & Hiring Decisions:** Implement/support this requirement exactly as described in the source row.
  - **Recruitment Process:** Recruitment Process
  - **User Stories Needed (IDs/titles):** REC-029
  - **User Stories Needed (IDs/titles):** As a HR Employee, I want to trigger pre-boarding tasks (contract signing, forms) after offer acceptance and before the start date, so new hire readiness is improved.
  - **Inputs Needed from Other Sub‑Systems:** Offer Acceptance Status
  - **Downstream Sub‑Systems Depending on This Output:** Onboarding Module (Task Checklist)
  - **Key BRs (IDs):** BR 26(c)
  - **Key BRs:** Once a candidate’s acceptance is received, the next module (Onboarding) should be triggered.
- [ ] **Setup & Task Management:** Implement/support this requirement exactly as described in the source row.
  - **Recruitment Process:** Onboarding Process
  - **User Stories Needed (IDs/titles):** As an Candidate, I want to upload signed contract and candidate required forms and templates to initiate the on boarding process.
  - **Inputs Needed from Other Sub‑Systems:** None (Configuration)
  - **Downstream Sub‑Systems Depending on This Output:** New Hire Tracker (ONB-004)
- [ ] **As an HR Manager, I want to be able to access signed contract detail to be able create an employee profile.:** Implement/support this requirement exactly as described in the source row.
  - **Onboarding Process:** Onboarding Process
  - **Setup & Task Management:** Setup & Task Management
  - **ONB-001:** ONB-002
  - **None (Configuration):** Recruitment (Signed Offer Letter/Contract)
  - **New Hire Tracker (ONB-004):** Employee Profile (EP)
  - **BR 8, 11:** BR 17(a, b)
- [ ] **As a New Hire, I want to receive reminders and notifications, so that I don’t miss important onboarding tasks.:** Implement/support this requirement exactly as described in the source row.
  - **Onboarding Process:** Onboarding Process
  - **Setup & Task Management:** Setup & Task Management
  - **ONB-004:** ONB-005
  - **None (Onboarding Checklist Data):** Notifications Module (N)
  - **BR 11(a, b):** BR 12
  - **The orientation program must include an onboarding workflow and support department-specific tasks and training plans.:** The system must support sending reminders and task assignments to responsible parties, and track delivery and status accordingly.
- [ ] **As a New Hire, I want to upload documents (e.g., ID, contracts, certifications), so that compliance is ensured.:** Implement/support this requirement exactly as described in the source row.
  - **Onboarding Process:** Onboarding Process
  - **Setup & Task Management:** Document Mgmt & Compliance
  - **ONB-004:** ONB-007
  - **None (Onboarding Checklist Data):** None (New Hire Input)
  - **Notifications (N):** Employee Profile (EP)
  - **BR 11(a, b):** BR 7
  - **The orientation program must include an onboarding workflow and support department-specific tasks and training plans.:** Documents must be collected and verified by the HR department before the first working day.
- [ ] **As a System Admin, I want to provision system access (payroll, email, internal systems), so that the employee can work.:** Implement/support this requirement exactly as described in the source row.
  - **Onboarding Process:** Onboarding Process
  - **Setup & Task Management:** Access, Resources & Provisioning
  - **ONB-004:** ONB-009
  - **None (Onboarding Checklist Data):** Employee Profile (New Hire Record)
  - **Notifications (N):** Notifications (N) to IT/Access Systems, Payroll
  - **BR 11(a, b):** BR 9(b)
  - **The orientation program must include an onboarding workflow and support department-specific tasks and training plans.:** Auto onboarding tasks are generated for IT (allocation of email, laptop, system access).
- [ ] **As a HR Employee, I want to reserve and track equipment, desk and access cards for new hires, so resources are ready on Day 1.:** Implement/support this requirement exactly as described in the source row.
  - **Onboarding Process:** Onboarding Process
  - **Setup & Task Management:** Access, Resources & Provisioning
  - **ONB-004:** ONB-012
  - **Notifications (N):** Notifications (N) to Facilities/Admin Systems
  - **BR 11(a, b):** BR 9(c)
  - **The orientation program must include an onboarding workflow and support department-specific tasks and training plans.:** Auto onboarding tasks are generated for Admin (allocation and assignment of workspace, ID badge).
- [ ] **As a HR Manager, I want automated account provisioning (SSO/email/tools) on start date and scheduled revocation on exit, so access is consistent and secure.:** Implement/support this requirement exactly as described in the source row.
  - **Onboarding Process:** Onboarding Process
  - **Setup & Task Management:** Access, Resources & Provisioning
  - **ONB-004:** ONB-013
  - **None (Onboarding Checklist Data):** System Admin Configuration
  - **Notifications (N):** IT/Access Systems, Offboarding
  - **BR 11(a, b):** BR 9(b), 20
  - **The orientation program must include an onboarding workflow and support department-specific tasks and training plans.:** IT (allocation of email, laptop, system access) is an automated task. The system should allow onboarding cancellation/termination of the created employee profile in case of a "no show".
- [ ] **As a HR Manager, I want the system to automatically process signing bonuses based on contract after a new hire is signed. which means you need to trigger service that fills collection that relates user to signing Bonuswhich is in payroll execution module:** Implement/support this requirement exactly as described in the source row.
  - **Onboarding Process:** Onboarding Process
  - **Payroll & Benefits Initiation:** Payroll & Benefits Initiation
  - **ONB-018:** ONB-019
  - **Recruitment (Contract Signing Date):** Recruitment (Contract Details)
  - **Payroll Module (PY):** Payroll Module (PY)
  - **BR 9(a):** BR 9(a)
  - **Auto onboarding tasks are generated for HR (payroll & benefits’ creation). This relates to the Payroll requirement REQ-PY-23 to automatically process payroll initiation.:** This relates to the Payroll requirement REQ-PY-27 to automatically process signing bonuses
- [ ] **As an HR Manager, I want to initiate termination reviews based on warnings and performance data / manager requests, so that exits are justified.:** Implement/support this requirement exactly as described in the source row.
  - **Onboarding Process:** Offboarding Process
  - **Payroll & Benefits Initiation:** Termination & Resignation Initiation
  - **ONB-018:** OFF-001
  - **Recruitment (Contract Signing Date):** Performance Management (PM) (Warnings/Low Scores)
  - **Payroll Module (PY):** Offboarding Approval Workflow
  - **BR 9(a):** BR 4
  - **Auto onboarding tasks are generated for HR (payroll & benefits’ creation). This relates to the Payroll requirement REQ-PY-23 to automatically process payroll initiation.:** Employee separation needs an effective date and a clearly stated and identified reason for exit. Termination reviews based on performance must follow due process.
- [ ] **As an HR Manager, I want an offboarding checklist (IT assets, ID cards, equipment), so no company property is lost.:** Implement/support this requirement exactly as described in the source row.
  - **Onboarding Process:** Offboarding Process
  - **Payroll & Benefits Initiation:** Clearance, Handover & Access Revocation
  - **ONB-018:** OFF-006
  - **Recruitment (Contract Signing Date):** None (Configuration)
  - **Payroll Module (PY):** Clearance Workflow (OFF-010)
  - **BR 9(a):** BR 13(a)
- [ ] **As a System Admin, I want to revoke system and account access upon termination, so security is maintained.:** Implement/support this requirement exactly as described in the source row.
  - **Onboarding Process:** Offboarding Process
  - **Payroll & Benefits Initiation:** Clearance, Handover & Access Revocation
  - **ONB-018:** OFF-007
  - **Recruitment (Contract Signing Date):** Employee Profile (Inactive Status)
  - **Payroll Module (PY):** Notifications (N) IT/Access Systems
  - **BR 9(a):** BR 3(c), 19
- [ ] **As HR Manager, I want multi-department exit clearance sign-offs (IT, Finance, Facilities, Line Manager), with statuses, so the employee is fully cleared.:** Implement/support this requirement exactly as described in the source row.
  - **Onboarding Process:** Offboarding Process
  - **Payroll & Benefits Initiation:** Clearance, Handover & Access Revocation
  - **ONB-018:** OFF-010
  - **Recruitment (Contract Signing Date):** Clearance Status Updates (from Depts)
  - **Payroll Module (PY):** Payroll (Final Settlement)
  - **BR 9(a):** BR 13(b, c), 14
  - **Auto onboarding tasks are generated for HR (payroll & benefits’ creation). This relates to the Payroll requirement REQ-PY-23 to automatically process payroll initiation.:** Clearance checklist required across departments (IT, HR, Admin, Finance). Final approvals/signature form should be filed to HR to complete the offboarding process.
- [ ] **As HR Manager, I want to send offboarding notification to trigger benefits termination and final pay calc (unused leave, deductions), so settlements are accurate. which means you need to trigger service that fills collection that relates user to benefit which is in payroll execution module:** Implement/support this requirement exactly as described in the source row.
  - **Onboarding Process:** Offboarding Process
  - **Payroll & Benefits Initiation:** Exit Settlements & Benefits
  - **ONB-018:** OFF-013
  - **Recruitment (Contract Signing Date):** Leaves Module (Balance), Employee Profile (Benefits)
  - **Payroll Module (PY):** Payroll Module (PY)
  - **BR 9(a):** BR 9, 11
  - **Auto onboarding tasks are generated for HR (payroll & benefits’ creation). This relates to the Payroll requirement REQ-PY-23 to automatically process payroll initiation.:** Leaves’ Balance must be reviewed and settled (unused annuals to be encashed). Benefits plans are set to be auto-terminated as of the end of the notice period.
- [ ] **As an Employee, I want to be able to request a Resignation request with reasoning. As an Employee, I want to be able to track my resignation request status.:** Implement/support this requirement exactly as described in the source row.
  - **Onboarding Process:** Offboarding Process
  - **Payroll & Benefits Initiation:** Termination & Resignation Initiation
  - **ONB-018:** OFF-018, OFF-019
  - **Recruitment (Contract Signing Date):** Employee Profile (Resignation Reason)
  - **Payroll Module (PY):** Offboarding Approval Workflow
  - **BR 9(a):** BR 6
  - **Auto onboarding tasks are generated for HR (payroll & benefits’ creation). This relates to the Payroll requirement REQ-PY-23 to automatically process payroll initiation.:** Employee separation can be triggered by resignation. A clearly identified offboarding approval workflow should be identified (e.g., Employee resigning > Line Manager > Financial approval > HR processing/approval).

### This phase manages attracting and selecting candidates, culminating in a signed offer and the triggering of pre-boarding tasks.
- [ ] **HR Manager defines standardized job description templates.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 1. Preparation & Templates
  - **Requirement ID:** REC-003
- [ ] **HR Manager establishes hiring process templates for stages and progress updates.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 2. Process Definition
  - **Requirement ID:** REC-004
- [ ] **HR Employee previews and publishes jobs on the company careers page.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 3. Job Posting
  - **Requirement ID:** REC-023
- [ ] **Candidate uploads CV and applies for a position.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 4. Application & Consent
  - **Requirement ID:** REC-007
- [ ] **Candidate gives consent for personal-data processing.:** Implement/support this requirement exactly as described in the source row.
  - **Requirement ID:** REC-028
- [ ] **HR Employee tags candidates as referrals.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 5. Referral Tagging
  - **Requirement ID:** REC-030
- [ ] **HR Employee tracks candidates through each stage of the hiring process.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 6. Candidate Tracking
  - **Requirement ID:** REC-008
- [ ] **HR Manager monitors recruitment progress across open positions.:** Implement/support this requirement exactly as described in the source row.
  - **Requirement ID:** REC-009
- [ ] **HR Employee uses structured assessment and scoring forms per role.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 7. Evaluation Setup
  - **Requirement ID:** REC-020
- [ ] **HR Employee schedules and manages interview invitations.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 8. Interview Coordination
  - **Requirement ID:** REC-010
- [ ] **HR Employee coordinates interview panels.:** Implement/support this requirement exactly as described in the source row.
  - **Requirement ID:** REC-021
- [ ] **HR Employee provides feedback/interview score for filtration.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 9. Feedback & Scoring
  - **Requirement ID:** REC-011
- [ ] **Candidate receives updates about application status.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 10. Communication
  - **Requirement ID:** REC-017
- [ ] **HR Employee sends automated rejection notifications.:** Implement/support this requirement exactly as described in the source row.
  - **Requirement ID:** REC-022
- [ ] **HR Manager manages job offers and approvals.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 11. Offer Management
  - **Requirement ID:** REC-014
- [ ] **HR Employee/Manager generates, sends and collects electronically signed offer letters.:** Implement/support this requirement exactly as described in the source row.
  - **Requirement ID:** REC-018
- [ ] **HR Employee triggers pre-boarding tasks after offer acceptance.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 12. Handoff to Onboarding
  - **Requirement ID:** REC-029

### This phase focuses on transitioning the accepted candidate to an active employee, ensuring compliance, resource allocation, and initial payroll setup.
- [ ] **HR Manager creates onboarding task checklists.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 1. Setup & Checklist
  - **Requirement ID:** ONB-001
- [ ] **HR Manager accesses signed contract detail to create an employee profile.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 2. Profile Creation
  - **Requirement ID:** ONB-002
- [ ] **New Hire uploads compliance documents (e.g., ID, certifications).:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 3. Document Collection
  - **Requirement ID:** ONB-007
- [ ] **HR Employee reserves and tracks equipment, desk and access cards.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 4. Resource Reservation
  - **Requirement ID:** ONB-012
- [ ] **System Admin provisions system access (payroll, email, internal systems).:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 5. System Access
  - **Requirement ID:** ONB-009
- [ ] **HR Manager ensures automated account provisioning on start date and scheduled revocation on exit.:** Implement/support this requirement exactly as described in the source row.
  - **Requirement ID:** ONB-013
- [ ] **New Hire views onboarding steps in a tracker.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 6. New Hire Tracking
  - **Requirement ID:** ONB-004
- [ ] **New Hire receives reminders and notifications.:** Implement/support this requirement exactly as described in the source row.
  - **Requirement ID:** ONB-005
- [ ] **HR Manager initiates system to automatically handle payroll initiation based on contract signing.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 7. Payroll Initiation
  - **Requirement ID:** ONB-018
- [ ] **HR Manager initiates system to automatically process signing bonuses.:** Implement/support this requirement exactly as described in the source row.
  - **Requirement ID:** ONB-019

### This phase manages the compliant separation of the employee, whether due to resignation or termination, focusing on asset recovery and final settlements.
- [ ] **Employee requests a Resignation request with reasoning.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 1. Initiation (Employee)
  - **Requirement ID:** OFF-018
- [ ] **Employee tracks resignation request status.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 2. Tracking Resignation
  - **Requirement ID:** OFF-019
- [ ] **HR Manager initiates termination reviews based on warnings and performance data/manager requests.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 3. Initiation (Manager/HR)
  - **Requirement ID:** OFF-001
- [ ] **HR Manager uses an offboarding checklist for asset recovery (IT assets, ID cards, equipment).:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 4. Clearance Checklist
  - **Requirement ID:** OFF-006
- [ ] **HR Manager obtains multi-department exit clearance sign-offs (IT, Finance, Facilities, Line Manager).:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 5. Multi-Department Sign-off
  - **Requirement ID:** OFF-010
- [ ] **System Admin revokes system and account access upon termination.:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 6. System Revocation
  - **Requirement ID:** OFF-007
- [ ] **HR Manager sends offboarding notification to trigger benefits termination and final pay calc:** Implement/support this requirement exactly as described in the source row.
  - **Step:** 7. Final Settlement Trigger
  - **Requirement ID:** OFF-013

## 3. Data & State Requirements

### Entities / Fields / Inputs Mentioned
- Organizational Structure (OS) (Jobs/Positions)
- None (System Configuration)
- Candidate CVs/Documents
- Recruitment (Candidate Status Tracking)
- Recruitment (Rejection Reason/Template)
- Hiring Process Template (REC-004)
- Time Management (TM), Email/Calendar systems
- Interview panel feedback/scores
- Evaluation Criteria (REC-015)
- Calendar/Time Management (Availability)
- Candidate data, Referral source info
- Recruitment data (REC-008)
- None (Candidate input)
- Financial Approval (REC-027)
- Offer template, Candidate signature data
- Offer Acceptance Status
- None (Configuration)

### Outputs / Downstream Integrations / Data Flow
- Recruitment (Job Posting)
- Recruitment (Candidate Tracking)
- External Careers Page
- Recruitment (Talent Pool)
- Candidate Self-Service Portal
- External Communication (Candidate Email)
- Recruitment (Status Tracking)
- Notifications (N)
- Recruitment (Applicant Scoring)
- Recruitment (Interview Scheduling/Feedback)
- Recruitment
- Onboarding
- Onboarding Module (Task Checklist)
- New Hire Tracker (ONB-004)

### IDs / Rules / Status Markers Detected
- BR, NFR-33, OFF, OFF-001, OFF-006, OFF-007, OFF-010, OFF-013, OFF-018, OFF-019, ONB, ONB-001, ONB-002, ONB-004, ONB-005, ONB-007, ONB-009, ONB-012, ONB-013, ONB-018, ONB-019, PY, REC, REC-003, REC-004, REC-007, REC-008, REC-009, REC-010, REC-011, REC-014, REC-015, REC-017, REC-018, REC-020, REC-021, REC-022, REC-023, REC-027, REC-028, REC-029, REC-030, REQ-PY-23, REQ-PY-27, TM, US

## 4. Technical & Non-Functional Requirements

### Constraints and Business Rules Extracted
- BR 2
- Each job requisition must include Job details (title, department, location, openings) and Qualifications and skills needed.
- BR 9
- Each application must be tracked through defined stages (e.g., Screening, Shortlisting, Interview, Offer, Hired).
- BR 6
- The system must allow automatic posting of approved requisitions to internal and external career sites.
- BR 12
- The system must support the storage/upload of applications with resumes, which creates the organization's talent pool.
- BR 27, BR 36
- Candidate Status Tracking must be easily visualized and up-to-date in real-time. The system must send automated alerts/emails to candidates regarding status updates.
- BR 36, BR 37
- The system must support email templates for communication (e.g., rejection). Communication logs must be stored in the applicant profile.
- BR 9, BR 11
- Applications must be tracked through defined stages. Recruiters and hiring managers must be notified of status changes via alerts or workflow emails.
- BR 19(a, c, d)
- Recruiters must be able to schedule interviews by selecting time slots, panel members, and modes. Interviewers must receive automatic calendar invites, and candidates must be notified automatically.
- BR 10, BR 22
- The system must allow adding comments and ratings at each stage. Feedback at each stage must be submitted by the panel/interviewers to ensure accuracy.
- BR 21, BR 23
- Criteria used in interview assessment are pre-set and agreed upon. The system needs to allow/house the multiple assessment tools to be used.
- BR 19(a, b), BR 20
- Interview scheduling requires selecting panel members. Panels need to possess the knowledge and/or training to conduct the needed interviews/selection tests.
- BR 14, BR 25
- Electronic screening includes rule-based filters. Tie-Breaking Rules should be predetermined and could be based on Internal candidate preference.
- BR 33
- Multiple reports could be generated like time-to-hire and source effectiveness.
- BR 28, NFR-33
- Storing the talent pool needs to be authorized by applicants in the early stages of the recruitment process. All data handling must comply with GDPR and labor laws.
- BR 26(b, c)
- The system must support securing related parties’ approval before sending out the offer. Once candidate acceptance is received, the next module (Onboarding) should be triggered.
- BR 26(a, d), BR 37
- The system supports issuing an offer letter which needs to be customizable and editable (e.g., include compensation/benefits). Communication logs must be stored.
- BR 26(c)
- Once a candidate’s acceptance is received, the next module (Onboarding) should be triggered.
- BR 17(a, b)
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

### UX / Edge Cases Explicitly or Strongly Implied by Source
- Approval/rejection paths must have clear status tracking and user feedback.
- Audit logs/history must persist changes, approvals, edits, and final records where mentioned.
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

| Row | Column A | Column B | Column C | Column D | Column E | Column F | Column G | Column H |
|---|---|---|---|---|---|---|---|---|
| 1 | Recruitment Process | Requirement Name | User Stories Needed (IDs/titles) | User Stories Needed (IDs/titles) | Inputs Needed from Other Sub‑Systems | Downstream Sub‑Systems Depending on This Output | Key BRs (IDs) | Key BRs |
| 2 | Recruitment Process | Job Design & Posting | REC-003 | As an HR Manager, I want to define standardized job description templates, so that postings are consistent. Each job requisition must include Job details (title, department, location, openings) and Qualifications and skills needed. | Organizational Structure (OS) (Jobs/Positions) | Recruitment (Job Posting) | BR 2 | Each job requisition must include Job details (title, department, location, openings) and Qualifications and skills needed. |
| 3 | Recruitment Process | Job Design & Posting | REC-004 | As an HR Manager, I want to be able to establish hiring processes templates so that the system can automatically update progress percentage. Each application must be tracked through defined stages (e.g., Screening, Shortlisting, Interview, Offer, Hired). | None (System Configuration) | Recruitment (Candidate Tracking) | BR 9 | Each application must be tracked through defined stages (e.g., Screening, Shortlisting, Interview, Offer, Hired). |
| 4 | Recruitment Process | Job Design & Posting | REC-023 | As a HR Employee, I want to preview and publish jobs on the company careers page with employer-brand content, so openings look professional. |  | External Careers Page | BR 6 | The system must allow automatic posting of approved requisitions to internal and external career sites. |
| 5 | Recruitment Process | Candidate App. & Comm. | REC-007 | As a Candidate, I want to upload my CV and apply for positions, so that I can be considered for opportunities. | Candidate CVs/Documents | Recruitment (Talent Pool) | BR 12 | The system must support the storage/upload of applications with resumes, which creates the organization's talent pool. |
| 6 | Recruitment Process | Candidate App. & Comm. | REC-017 | As a Candidate, I want to receive updates about my application status, so that I know where I stand. | Recruitment (Candidate Status Tracking) | Candidate Self-Service Portal | BR 27, BR 36 | Candidate Status Tracking must be easily visualized and up-to-date in real-time. The system must send automated alerts/emails to candidates regarding status updates. |
| 7 | Recruitment Process | Candidate App. & Comm. | REC-022 | As a HR Employee, I want automated rejection notifications and templates, so candidates are informed respectfully and consistently. | Recruitment (Rejection Reason/Template) | External Communication (Candidate Email) | BR 36, BR 37 | The system must support email templates for communication (e.g., rejection). Communication logs must be stored in the applicant profile. |
| 8 | Recruitment Process | Candidate Tracking & Eval. | REC-008 | As a HR Employee, I want to track candidates through each stage of the hiring process, so that I can manage progress. | Hiring Process Template (REC-004) | Recruitment (Status Tracking) | BR 9, BR 11 | Applications must be tracked through defined stages. Recruiters and hiring managers must be notified of status changes via alerts or workflow emails. |
| 9 | Recruitment Process | Candidate Tracking & Eval. | REC-010 | As a HR Employee, I want to schedule and manage interview invitations, so that candidates are engaged efficiently. | Time Management (TM), Email/Calendar systems | Notifications (N) | BR 19(a, c, d) | Recruiters must be able to schedule interviews by selecting time slots, panel members, and modes. Interviewers must receive automatic calendar invites, and candidates must be notified automatically. |
| 10 | Recruitment Process | Candidate Tracking & Eval. | REC-011 | As an HR Employee, I want to be able to provide feedback/interview score for scheduled interviews for filtration. Recruiters must be able to schedule interviews by selecting time slots, panel members, and modes. Interviewers must receive automatic calendar invites, and candidates must be notified automatically. | Interview panel feedback/scores | Recruitment (Applicant Scoring) | BR 10, BR 22 | The system must allow adding comments and ratings at each stage. Feedback at each stage must be submitted by the panel/interviewers to ensure accuracy. |
| 11 | Recruitment Process | Candidate Tracking & Eval. | REC-020 | As an HR Employee, I want structured assessment and scoring forms per role, so evaluations are consistent and auditable. | Evaluation Criteria (REC-015) | Recruitment (Applicant Scoring) | BR 21, BR 23 | Criteria used in interview assessment are pre-set and agreed upon. The system needs to allow/house the multiple assessment tools to be used. |
| 12 | Recruitment Process | Candidate Tracking & Eval. | REC-021 | As a HR Employee, I want to coordinate interview panels (members, availability, scoring), so scheduling and feedback collection are centralized. | Calendar/Time Management (Availability) | Recruitment (Interview Scheduling/Feedback) | BR 19(a, b), BR 20 | Interview scheduling requires selecting panel members. Panels need to possess the knowledge and/or training to conduct the needed interviews/selection tests. |
| 13 | Recruitment Process | Candidate Tracking & Eval. | REC-030 | As a HR Employee, I want to be able to tag candidates as referrals in order to give them a higher chance of having an earlier interview. | Candidate data, Referral source info | Recruitment | BR 14, BR 25 | Electronic screening includes rule-based filters. Tie-Breaking Rules should be predetermined and could be based on Internal candidate preference. |
| 14 | Recruitment Process | Recruitment Analytics | REC-009 | As an HR Manager, I want to monitor recruitment progress across all open positions, so that I stay informed. | Recruitment data (REC-008) | Recruitment | BR 33 | Multiple reports could be generated like time-to-hire and source effectiveness. |
| 15 | Recruitment Process | Compliance & B. Checks | REC-028 | As a Candidate, I want to give consent for personal-data processing and background checks, so the system remains compliant with privacy laws. | None (Candidate input) | Recruitment | BR 28, NFR-33 | Storing the talent pool needs to be authorized by applicants in the early stages of the recruitment process. All data handling must comply with GDPR and labor laws. |
| 16 | Recruitment Process | Offers & Hiring Decisions | REC-014 | As an HR Manager, I want to manage job offers and approvals, so that candidates can be hired smoothly. | Financial Approval (REC-027) | Onboarding | BR 26(b, c) | The system must support securing related parties’ approval before sending out the offer. Once candidate acceptance is received, the next module (Onboarding) should be triggered. |
| 17 | Recruitment Process | Offers & Hiring Decisions | REC-018 | As a HR Employee/HR Manager, I want to generate, send and collect electronically signed offer letters, so candidates can accept offers quickly and legally. | Offer template, Candidate signature data | Onboarding | BR 26(a, d), BR 37 | The system supports issuing an offer letter which needs to be customizable and editable (e.g., include compensation/benefits). Communication logs must be stored. |
| 18 | Recruitment Process | Offers & Hiring Decisions | REC-029 | As a HR Employee, I want to trigger pre-boarding tasks (contract signing, forms) after offer acceptance and before the start date, so new hire readiness is improved. | Offer Acceptance Status | Onboarding Module (Task Checklist) | BR 26(c) | Once a candidate’s acceptance is received, the next module (Onboarding) should be triggered. |
| 19 | Onboarding Process | Setup & Task Management |  | As an Candidate, I want to upload signed contract and candidate required forms and templates to initiate the on boarding process. | None (Configuration) | New Hire Tracker (ONB-004) |  |  |
| 20 | Onboarding Process | Setup & Task Management | ONB-001 | As an HR Manager, I want to create onboarding task checklists, so that new hires complete all required steps. | None (Configuration) | New Hire Tracker (ONB-004) | BR 8, 11 |  |
| 21 | Onboarding Process | Setup & Task Management | ONB-002 | As an HR Manager, I want to be able to access signed contract detail to be able create an employee profile. | Recruitment (Signed Offer Letter/Contract) | Employee Profile (EP) | BR 17(a, b) |  |
| 22 | Onboarding Process | Setup & Task Management | ONB-004 | As a New Hire, I want to view my onboarding steps in a tracker, so that I know what to complete next. | None (Onboarding Checklist Data) | Notifications (N) | BR 11(a, b) | The orientation program must include an onboarding workflow and support department-specific tasks and training plans. |
| 23 | Onboarding Process | Setup & Task Management | ONB-005 | As a New Hire, I want to receive reminders and notifications, so that I don’t miss important onboarding tasks. | Notifications Module (N) |  | BR 12 | The system must support sending reminders and task assignments to responsible parties, and track delivery and status accordingly. |
| 24 | Onboarding Process | Document Mgmt & Compliance | ONB-007 | As a New Hire, I want to upload documents (e.g., ID, contracts, certifications), so that compliance is ensured. | None (New Hire Input) | Employee Profile (EP) | BR 7 | Documents must be collected and verified by the HR department before the first working day. |
| 25 | Onboarding Process | Access, Resources & Provisioning | ONB-009 | As a System Admin, I want to provision system access (payroll, email, internal systems), so that the employee can work. | Employee Profile (New Hire Record) | Notifications (N) to IT/Access Systems, Payroll | BR 9(b) | Auto onboarding tasks are generated for IT (allocation of email, laptop, system access). |
| 26 | Onboarding Process | Access, Resources & Provisioning | ONB-012 | As a HR Employee, I want to reserve and track equipment, desk and access cards for new hires, so resources are ready on Day 1. |  | Notifications (N) to Facilities/Admin Systems | BR 9(c) | Auto onboarding tasks are generated for Admin (allocation and assignment of workspace, ID badge). |
| 27 | Onboarding Process | Access, Resources & Provisioning | ONB-013 | As a HR Manager, I want automated account provisioning (SSO/email/tools) on start date and scheduled revocation on exit, so access is consistent and secure. | System Admin Configuration | IT/Access Systems, Offboarding | BR 9(b), 20 | IT (allocation of email, laptop, system access) is an automated task. The system should allow onboarding cancellation/termination of the created employee profile in case of a "no show". |
| 28 | Onboarding Process | Payroll & Benefits Initiation | ONB-018 | As a HR Manager, I want the system to automatically handle payroll initiation based on the contract signing day for the current payroll cycle. just setting start date if done in any prev phase you can skip since it is handled | Recruitment (Contract Signing Date) | Payroll Module (PY) | BR 9(a) | Auto onboarding tasks are generated for HR (payroll & benefits’ creation). This relates to the Payroll requirement REQ-PY-23 to automatically process payroll initiation. |
| 29 | Onboarding Process | Payroll & Benefits Initiation | ONB-019 | As a HR Manager, I want the system to automatically process signing bonuses based on contract after a new hire is signed. which means you need to trigger service that fills collection that relates user to signing Bonuswhich is in payroll execution module | Recruitment (Contract Details) | Payroll Module (PY) | BR 9(a) | This relates to the Payroll requirement REQ-PY-27 to automatically process signing bonuses |
| 30 | Offboarding Process | Termination & Resignation Initiation | OFF-001 | As an HR Manager, I want to initiate termination reviews based on warnings and performance data / manager requests, so that exits are justified. | Performance Management (PM) (Warnings/Low Scores) | Offboarding Approval Workflow | BR 4 | Employee separation needs an effective date and a clearly stated and identified reason for exit. Termination reviews based on performance must follow due process. |
| 31 | Offboarding Process | Clearance, Handover & Access Revocation | OFF-006 | As an HR Manager, I want an offboarding checklist (IT assets, ID cards, equipment), so no company property is lost. | None (Configuration) | Clearance Workflow (OFF-010) | BR 13(a) |  |
| 32 | Offboarding Process | Clearance, Handover & Access Revocation | OFF-007 | As a System Admin, I want to revoke system and account access upon termination, so security is maintained. | Employee Profile (Inactive Status) | Notifications (N) IT/Access Systems | BR 3(c), 19 |  |
| 33 | Offboarding Process | Clearance, Handover & Access Revocation | OFF-010 | As HR Manager, I want multi-department exit clearance sign-offs (IT, Finance, Facilities, Line Manager), with statuses, so the employee is fully cleared. | Clearance Status Updates (from Depts) | Payroll (Final Settlement) | BR 13(b, c), 14 | Clearance checklist required across departments (IT, HR, Admin, Finance). Final approvals/signature form should be filed to HR to complete the offboarding process. |
| 34 | Offboarding Process | Exit Settlements & Benefits | OFF-013 | As HR Manager, I want to send offboarding notification to trigger benefits termination and final pay calc (unused leave, deductions), so settlements are accurate. which means you need to trigger service that fills collection that relates user to benefit which is in payroll execution module | Leaves Module (Balance), Employee Profile (Benefits) | Payroll Module (PY) | BR 9, 11 | Leaves’ Balance must be reviewed and settled (unused annuals to be encashed). Benefits plans are set to be auto-terminated as of the end of the notice period. |
| 35 | Offboarding Process | Termination & Resignation Initiation | OFF-018, OFF-019 | As an Employee, I want to be able to request a Resignation request with reasoning. As an Employee, I want to be able to track my resignation request status. | Employee Profile (Resignation Reason) | Offboarding Approval Workflow | BR 6 | Employee separation can be triggered by resignation. A clearly identified offboarding approval workflow should be identified (e.g., Employee resigning > Line Manager > Financial approval > HR processing/approval). |
| 36 | Workflow: Minimized Recruitment, Onboarding, and Offboarding |  |  |  |  |  |  |  |
| 37 | The workflow traces the sequence of actions starting from job definition (Recruitment) through new hire setup (Onboarding) and finally through separation (Offboarding). |  |  |  |  |  |  |  |
| 38 | Phase 1: Recruitment (REC) |  |  |  |  |  |  |  |
| 39 | This phase manages attracting and selecting candidates, culminating in a signed offer and the triggering of pre-boarding tasks. |  |  |  |  |  |  |  |
| 40 | Step | Requirement ID | User Story Summary / Action |  |  |  |  |  |
| 41 | 1. Preparation & Templates | REC-003 | HR Manager defines standardized job description templates. |  |  |  |  |  |
| 42 | 2. Process Definition | REC-004 | HR Manager establishes hiring process templates for stages and progress updates. |  |  |  |  |  |
| 43 | 3. Job Posting | REC-023 | HR Employee previews and publishes jobs on the company careers page. |  |  |  |  |  |
| 44 | 4. Application & Consent | REC-007 | Candidate uploads CV and applies for a position. |  |  |  |  |  |
| 45 |  | REC-028 | Candidate gives consent for personal-data processing. |  |  |  |  |  |
| 46 | 5. Referral Tagging | REC-030 | HR Employee tags candidates as referrals. |  |  |  |  |  |
| 47 | 6. Candidate Tracking | REC-008 | HR Employee tracks candidates through each stage of the hiring process. |  |  |  |  |  |
| 48 |  | REC-009 | HR Manager monitors recruitment progress across open positions. |  |  |  |  |  |
| 49 | 7. Evaluation Setup | REC-020 | HR Employee uses structured assessment and scoring forms per role. |  |  |  |  |  |
| 50 | 8. Interview Coordination | REC-010 | HR Employee schedules and manages interview invitations. |  |  |  |  |  |
| 51 |  | REC-021 | HR Employee coordinates interview panels. |  |  |  |  |  |
| 52 | 9. Feedback & Scoring | REC-011 | HR Employee provides feedback/interview score for filtration. |  |  |  |  |  |
| 53 | 10. Communication | REC-017 | Candidate receives updates about application status. |  |  |  |  |  |
| 54 |  | REC-022 | HR Employee sends automated rejection notifications. |  |  |  |  |  |
| 55 | 11. Offer Management | REC-014 | HR Manager manages job offers and approvals. |  |  |  |  |  |
| 56 |  | REC-018 | HR Employee/Manager generates, sends and collects electronically signed offer letters. |  |  |  |  |  |
| 57 | 12. Handoff to Onboarding | REC-029 | HR Employee triggers pre-boarding tasks after offer acceptance. |  |  |  |  |  |
| 58 | Phase 2: Onboarding (ONB) |  |  |  |  |  |  |  |
| 59 | This phase focuses on transitioning the accepted candidate to an active employee, ensuring compliance, resource allocation, and initial payroll setup. |  |  |  |  |  |  |  |
| 60 | Step | Requirement ID | User Story Summary / Action |  |  |  |  |  |
| 61 | 1. Setup & Checklist | ONB-001 | HR Manager creates onboarding task checklists. |  |  |  |  |  |
| 62 | 2. Profile Creation | ONB-002 | HR Manager accesses signed contract detail to create an employee profile. |  |  |  |  |  |
| 63 | 3. Document Collection | ONB-007 | New Hire uploads compliance documents (e.g., ID, certifications). |  |  |  |  |  |
| 64 | 4. Resource Reservation | ONB-012 | HR Employee reserves and tracks equipment, desk and access cards. |  |  |  |  |  |
| 65 | 5. System Access | ONB-009 | System Admin provisions system access (payroll, email, internal systems). |  |  |  |  |  |
| 66 |  | ONB-013 | HR Manager ensures automated account provisioning on start date and scheduled revocation on exit. |  |  |  |  |  |
| 67 | 6. New Hire Tracking | ONB-004 | New Hire views onboarding steps in a tracker. |  |  |  |  |  |
| 68 |  | ONB-005 | New Hire receives reminders and notifications. |  |  |  |  |  |
| 69 | 7. Payroll Initiation | ONB-018 | HR Manager initiates system to automatically handle payroll initiation based on contract signing. |  |  |  |  |  |
| 70 |  | ONB-019 | HR Manager initiates system to automatically process signing bonuses. |  |  |  |  |  |
| 71 | Phase 3: Offboarding (OFF) |  |  |  |  |  |  |  |
| 72 | This phase manages the compliant separation of the employee, whether due to resignation or termination, focusing on asset recovery and final settlements. |  |  |  |  |  |  |  |
| 73 | Step | Requirement ID | User Story Summary / Action |  |  |  |  |  |
| 74 | 1. Initiation (Employee) | OFF-018 | Employee requests a Resignation request with reasoning. |  |  |  |  |  |
| 75 | 2. Tracking Resignation | OFF-019 | Employee tracks resignation request status. |  |  |  |  |  |
| 76 | 3. Initiation (Manager/HR) | OFF-001 | HR Manager initiates termination reviews based on warnings and performance data/manager requests. |  |  |  |  |  |
| 77 | 4. Clearance Checklist | OFF-006 | HR Manager uses an offboarding checklist for asset recovery (IT assets, ID cards, equipment). |  |  |  |  |  |
| 78 | 5. Multi-Department Sign-off | OFF-010 | HR Manager obtains multi-department exit clearance sign-offs (IT, Finance, Facilities, Line Manager). |  |  |  |  |  |
| 79 | 6. System Revocation | OFF-007 | System Admin revokes system and account access upon termination. |  |  |  |  |  |
| 80 | 7. Final Settlement Trigger | OFF-013 | HR Manager sends offboarding notification to trigger benefits termination and final pay calc |  |  |  |  |  |
| 81 | Futher Elaboration |  |  |  |  |  |  |  |
| 82 | Step | Actor | Action / Process | Supporting User Stories (US) and Rules (BR) | Outputs & Data Flow |  |  |  |
| 83 | Phase I: Recruitment (Acquisition & Offer) |  |  |  |  |  |  |  |
| 84 | 1. Setup Templates | HR Manager | Define standardized job description templates [REC-003] and establish hiring process templates [REC-004]. | US: REC-003, REC-004. BR: Process template defines stages and progress percentage. | Output: Standardized Templates (Stored). Data Flow: Consumed by job posting (REC-023). |  |  |  |
| 85 | 2. Publish Job | HR Employee | Preview and publish jobs on the company careers page [REC-023]. | US: REC-023. BR: Posting must be automatic once approved. | Output: Active Job Posting (Live). Data Flow: Feeds job list to Candidate Dashboard. Updates Org Structure (position marked “Vacant”). |  |  |  |
| 86 | 3. Application & Consent | Candidate | Upload CV [REC-007] and give consent for personal-data processing [REC-028]. | US: REC-007, REC-028. BR: Storing applications requires applicant authorization. | Output: Applicant Record; Consent Logged. Data Flow: CV stored in Talent Pool; consent enables compliance checks. |  |  |  |
| 87 | 4. Pipeline & Tags | HR Employee | Tag candidates as referrals [REC-030] and track candidates through each stage of the hiring process [REC-008]. | US: REC-030, REC-008. BR: Applications tracked through defined stages. Referrals get preferential filtering. | Output: Updated Candidate Status; Referral Tagged. Data Flow: Status change triggers notifications (N-004). |  |  |  |
| 88 | 5. Evaluation | HR Employee | Use structured assessment and scoring forms per role [REC-020], coordinate interviews [REC-021], and schedule/manage invitations [REC-010]. | US: REC-020, REC-021, REC-010, REC-011. BR: Structured assessment forms required; ranking rules enforced. | Output: Interview Feedback / Score Completed. Data Flow: Scores logged to candidate record for ranking. |  |  |  |
| 89 | 6. Monitoring & Communication | HR Manager / Candidate | HR monitors recruitment progress [REC-009]; candidates get automatic updates [REC-017]. | US: REC-009, REC-017. BR: Status tracking must be real-time and visualized; automated notifications required. | Output: Progress Dashboard View; Status Notifications (N-051). Data Flow: Consumes pipeline data. |  |  |  |
| 90 | 7. Offer & Transition | HR Manager / HR Employee | Manage job offers and approvals [REC-014]; generate and send e-signed offers [REC-018]; send automated rejections [REC-022]; trigger pre-boarding [REC-029]. | US: REC-014, REC-018, REC-022, REC-029. BR: Offer acceptance triggers Onboarding; offer data used for contract creation. | Output: Signed Offer Letter (Stored); Rejection Sent. Data Flow: Triggers Onboarding initiation; data populates Employee Profile. |  |  |  |
| 91 | Phase II: Onboarding (Integration & Provisioning) |  |  |  |  |  |  |  |
| 92 | 8. Profile Creation & Checklist | HR Manager | Create onboarding task checklists [ONB-001]; access signed contract to create employee profile [ONB-002]. | US: ONB-001, ONB-002. BR: Triggered by offer acceptance; checklists customizable. | Output: Employee Profile (Active); Onboarding Checklist (Activated). Data Flow: Uses signed contract data from Recruitment; outputs to Employee Profile. |  |  |  |
| 93 | 9. Compliance & Tracking | New Hire | View onboarding tracker [ONB-004]; receive reminders [ONB-005]; upload compliance documents [ONB-007]. | US: ONB-004, ONB-005, ONB-007. BR: Tracker and reminders required; documents stored securely. | Output: Documents Uploaded (Stored); Task Progress Updated. Data Flow: Documents stored in Employee Profile. |  |  |  |
| 94 | 10. Resource Provisioning | HR Employee / System Admin | Reserve and track equipment [ONB-012]; provision secure system access [ONB-009]. | US: ONB-012, ONB-009. BR: IT and payroll access automated; all resources tracked. | Output: Access Granted; Equipment Reserved. Data Flow: Logged for audit; feeds Time Management (clock access). |  |  |  |
| 95 | 11. Payroll Initiation & Benefits | HR Manager | Automate payroll initiation upon contract signing [ONB-018]; process signing bonuses [ONB-019]. | US: ONB-018, ONB-019. BR: Bonuses treated as distinct payroll components; payroll trigger automatic. | Output: Payroll Initiation Triggered; Bonus Processed. Data Flow: Triggers payroll processing steps (REQ-PY-23, REQ-PY-27). |  |  |  |
| 96 | 12. Scheduled Access Management | HR Manager / System Admin | Schedule automatic provisioning and revocation of accounts [ONB-013]. | US: ONB-013. BR: Provisioning and security must be consistent. | Output: Scheduled Revocation Flag. Data Flow: Info passed to Offboarding (OFF-007) for security control. |  |  |  |
| 97 | Phase III: Offboarding (Separation & Clearance) |  |  |  |  |  |  |  |
| 98 | 13. Exit Initiation | Employee / HR Manager | Employee submits resignation [OFF-018] or HR initiates termination review [OFF-001]. | US: OFF-018, OFF-019, OFF-001. BR: Separation may result from resignation or termination; justification mandatory. | Output: Resignation Request Submitted; Termination Review Started. Data Flow: Status triggers workflow approval. |  |  |  |
| 99 | 14. Clearance & Assets | HR Manager | Manage offboarding checklist and departmental sign-offs (IT, Finance, Facilities, etc.) [OFF-006, OFF-010]. | US: OFF-006, OFF-010. BR: Multi-department clearance required; completion tracked. | Output: Offboarding Checklist Active; Clearance Sign-offs Logged. Data Flow: Clearance governs final payroll release. |  |  |  |
| 100 | 15. Security Revocation | System Admin | Revoke system and account access on termination [OFF-007]. | US: OFF-007. BR: Access revocation required for security. | Output: Access Disabled (Logged). Data Flow: Logs stored in audit trail; confirms ONB-013 revocation. |  |  |  |
| 101 | 16. Final Settlement | HR Manager | Trigger final pay calculation and benefits termination [OFF-013]. | US: OFF-013. BR: Final pay includes unused leave, deductions, loans, severance; benefits auto-terminate. | Output: Final Pay Calculation Triggered; Benefits Termination Scheduled. Data Flow: Sends encashment data from Leaves; triggers Payroll processing. |  |  |  |