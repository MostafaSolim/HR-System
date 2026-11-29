# Payroll requirements

## Main export

| Row | Column A | Column B | Column C | Column D | Column E | Column F |
|---|---|---|---|---|---|---|
| 1 | Requirements table | Requirements table | Requirements table | Requirements table | Requirements table | Requirements table |
| 2 | Payroll Configuration & Policy Setup | Payroll Configuration & Policy Setup | Payroll Configuration & Policy Setup | Payroll Configuration & Policy Setup | Payroll Configuration & Policy Setup | Payroll Configuration & Policy Setup |
| 3 | Phase | Requirement Name | User Stories Needed (IDs/titles) | Inputs Needed from Other Sub‑Systems | Downstream Sub‑Systems Depending on This Output | Key BRs (IDs) |
| 4 | 1. Define structure (all configuration should have status Draft meaning it needs payroll manger approval before any publishing so when creating the status is draft and editing is allowed in case of draft status only ) | Payroll policies configuration (Create , Edit ,View) status :draft | REQ-PY-1 |  |  | BR 1, BR 9 |
| 5 | 1. Define structure (all configuration should have status Draft meaning it needs payroll manger approval before any publishing so when creating the status is draft and editing is allowed in case of draft status only ) | Pay grades(Position ,Gross Salary= base Pay+ allowances) configuration : (Create , Edit ,View) status :draft | REQ-PY-2 | Organizational Structure (Job Grade/Band) concept only |  | BR 10, BR 31 |
| 6 | 1. Define structure (all configuration should have status Draft meaning it needs payroll manger approval before any publishing so when creating the status is draft and editing is allowed in case of draft status only ) | Pay types configuration (Create , Edit ,View) status :draft | REQ-PY-5 |  |  | BR 1, BR 2 |
| 7 | 1. Define structure (all configuration should have status Draft meaning it needs payroll manger approval before any publishing so when creating the status is draft and editing is allowed in case of draft status only ) | Allowance configuration (Create , Edit ,View) status :draft | REQ-PY-7 |  |  | BR9 ,BR 39 |
| 8 | 1. Define structure (all configuration should have status Draft meaning it needs payroll manger approval before any publishing so when creating the status is draft and editing is allowed in case of draft status only ) | Signing Bonses and Payroll initiation configuration (Create , Edit ,View) status :draft | REQ-PY-19 | Onboarding (Contract details) concept only | Onboarding (Contract details) | BR 56 |
| 9 | 1. Define structure (all configuration should have status Draft meaning it needs payroll manger approval before any publishing so when creating the status is draft and editing is allowed in case of draft status only ) | Resignation and termination compensations and benefits and their terms configuration (Create , Edit ,View) status :draft | REQ-PY-20 | Offboarding (Severance rules/terms)concept only | Offboarding (Severance rules/terms) |  |
| 10 | 2. Embed Compliance (all configuration (except company wide settings )should have status Draft meaning it needs payroll manger approval or Hr manger depending on type of configuration before any publishing so when creating the status is draft and editing is allowed in case of draft status only ) | Tax rules and laws (e.g., progressive tax rates, exemptions, threshold) configuration (Create ,View) status :draft | REQ-PY-10 |  |  | BR 5, BR 6 |
| 11 | 2. Embed Compliance (all configuration (except company wide settings )should have status Draft meaning it needs payroll manger approval or Hr manger depending on type of configuration before any publishing so when creating the status is draft and editing is allowed in case of draft status only ) | Legal rules update when laws change (Edit) | REQ-PY-12 |  |  |  |
| 12 | 2. Embed Compliance (all configuration (except company wide settings )should have status Draft meaning it needs payroll manger approval or Hr manger depending on type of configuration before any publishing so when creating the status is draft and editing is allowed in case of draft status only ) | Different Insurance brackets configuration with defined salary ranges and contribution percentages for both employer and employee (Create , Edit ,View) status :draft | REQ-PY-21 |  |  | BR 7, BR 8, BR 31 |
| 13 | 3. Configure system | Company-wide settings configuration (like pay dates, time zone, and currency) ( Create , Edit ,View) status : draft | REQ-PY-15 |  |  | BR 3 |
| 14 | 3. Configure system | Back up data regularly | REQ-PY-16 |  |  |  |
| 15 | 4. Approve Configuration(even payroll manager can not edit after it's approved so only way is to delete then specialist can create a new one) | Payroll System configuration approval/rejection (View,Edit, Approve/reject, delete) execluding insurance &Company wide settings | REQ-PY-18 |  |  |  |
| 16 | 5. HR oversight | Review and update insurance brackets configuration (approve/rejecet ,Edit, View, delete) | REQ-PY-22 |  |  |  |
| 17 | Payroll Execution | Payroll Execution | Payroll Execution | Payroll Execution | Payroll Execution | Payroll Execution |
| 18 | Phase | Requirement Name | User Stories Needed (IDs/titles) | Inputs Needed from Other Sub‑Systems | Downstream Sub‑Systems Depending on This Output | Key BRs (IDs) |
| 19 | 0. Needed reviews/approvals before start of payroll initiation | Signing bonus review (approve or reject) | REQ-PY-28 |  |  | BR 24 |
| 20 | 0. Needed reviews/approvals before start of payroll initiation | Signing bonus edit (givenAmount in the schema ) | REQ-PY-29 |  |  | BR 25 |
| 21 | 0. Needed reviews/approvals before start of payroll initiation | Termination and Resignation benefits review/ (approve or reject) | REQ-PY-31 |  |  | BR 26 |
| 22 | 0. Needed reviews/approvals before start of payroll initiation | Termination and Resignation benefits edit (givenAmount in the schema ) | REQ-PY-32 |  |  | BR 27 |
| 23 | 1. Intiate Run => goal: draft version of payroll | Review Payroll period ( Approve or Reject) (see flow below to handle it using only Frontend) | REQ-PY-24 |  |  |  |
| 24 | 1. Intiate Run => goal: draft version of payroll | Edit payroll initiation (period) if rejected | REQ-PY-26 |  |  |  |
| 25 | 1. Intiate Run => goal: draft version of payroll | Start Automatic processing of payroll initiation | REQ-PY-23 |  |  |  |
| 26 | 1.1. Payroll Draft Generation | 1.1. Payroll Draft Generation | REQ-PY-1 |  |  | BR 64,BR 63,BR 66, BR 36, BR 31, BR 2, BR 46 |
| 27 | 1.1.A. Fetch employees and check for Hr Events (newhire(probabtion), terminated/resigned), refunds | Check Hr Events (new hire, termination,resigned) | REQ-PY-2 |  |  | BR 56,BR2 9 |
| 28 | 1.1.A. Fetch employees and check for Hr Events (newhire(probabtion), terminated/resigned), refunds | Auto processes signing bonus in case of new hire | REQ-PY-27 | Onboarding (Bonus flag/value)concept wise |  | BR 28, BR 24 |
| 29 | 1.1.A. Fetch employees and check for Hr Events (newhire(probabtion), terminated/resigned), refunds | Auto process resignation and termination benefits | REQ-PY-30 | Offboarding (Resignation status) concept wise |  | BR 29, BR 31 |
| 30 | 1.1.B Salary calculations (Gross to Net) Gross based on PayGrade | Deductions calculations (taxes(Tax = % of Base Salary), insurance) = Net salary | REQ-PY-3 |  |  | BR 11, BR 34 |
| 31 | 1.1.B Salary calculations (Gross to Net) Gross based on PayGrade | Salary calculation netPay=(Net - Penalties:(missing working hours/ days)+ refunds (if available) ) | need all previos | Time Management (Working hours/OT); Leaves (Paid/Unpaid leave) |  | BR 1, BR 3, BR 9, BR 20, BR 60, BR 35 , BR 31, BR 34 |
| 32 | 1.1.C Payroll Draft file | Darft generatation | REQ-PY-4 |  |  | BR 9 |
| 33 | 2. Exceptions => goal : payroll becomes under review | Flag irregularities (e.g., sudden salary spikes, missing bank accounts, negative net pay) (only one can happen do not over complicate it on yourself) | REQ-PY-5 |  |  |  |
| 34 | 3. Review and Approval for each under review/draft payroll => goal freeze | Payroll specialist Review system-generated payroll results in a preview dashboard | REQ-PY-6 |  |  |  |
| 35 | 3. Review and Approval for each under review/draft payroll => goal freeze | Manager and finance (approval need) send for approval (publish it from their side) | REQ-PY-12 |  |  | BR 30 |
| 36 | 3. Review and Approval for each under review/draft payroll => goal freeze | Payroll Manager Review payroll draft & view , Resolve escalated irregularities( since i was asked about it, for simplicity just make exception string empty when resolving) | REQ-PY-20 |  |  |  |
| 37 | 3. Review and Approval for each under review/draft payroll => goal freeze | Payroll Manger Approval before distribution approval | REQ-PY-22 |  |  |  |
| 38 | 3. Review and Approval for each under review/draft payroll => goal freeze | Finance staff Approvall payroll distribution so payments status is Paid | REQ-PY-15 |  |  | BR 18 |
| 39 | 3. Review and Approval for each under review/draft payroll => goal freeze | Payroll Manager view, lock and freeaze finalized payroll | REQ-PY-7 |  |  |  |
| 40 | 3. Review and Approval for each under review/draft payroll => goal freeze | Payroll Manager unfreeze payrolls after entering the reason | REQ-PY-19 |  |  |  |
| 41 | 4. Payslips Generation | System automatically generate and distribute employee payslips after REQ-PY-15& REQ-PY-7 so payment status is paid since we dont handle integration with bank system. So payroll specialist can view them | REQ-PY-8 |  |  | BR 17 |
| 42 | Payroll tracking | Payroll tracking | Payroll tracking | Payroll tracking | Payroll tracking | Payroll tracking |
| 43 | Phase | Requirement Names | User Stories Needed (IDs/titles) | Inputs Needed from Other Sub‑Systems | Downstream Sub‑Systems Depending on This Output | Key BRs (IDs) |
| 44 | 1. Employee Self-service | view and download his/her payslip online | REQ-PY-1 |  |  | BR 17 |
| 45 | 1. Employee Self-service | View status and details of his/her payslips | REQ-PY-2 |  |  |  |
| 46 | 1. Employee Self-service | View my base salary according to my employment contract (full-time, part-time.) | REQ-PY-3 | Employee Profile (Contract/Job info) |  | BR 2 |
| 47 | 1. Employee Self-service | View compensation for unused leave days | REQ-PY-5 | Leaves (Encashment calculation) |  |  |
| 48 | 1. Employee Self-service | View transportation or commuting compensation | REQ-PY-7 |  |  |  |
| 49 | 1. Employee Self-service | View detailed tax deductions (income tax, social contributions, etc.) along with the law or rule applied | REQ-PY-8 |  |  | BR 5, BR 6 |
| 50 | 1. Employee Self-service | View insurance deductions (health, pension, unemployment, etc.) itemized | REQ-PY-9 |  |  |  |
| 51 | 1. Employee Self-service | View any salary deductions due to misconduct or unapproved absenteeism (missing days) | REQ-PY-10 | Time Management (Absenteeism records) |  |  |
| 52 | 1. Employee Self-service | View deductions for unpaid leave day | REQ-PY-11 | Leaves (Unpaid leave status) |  | BR 11 |
| 53 | 1. Employee Self-service | View salary history | REQ-PY-13 |  |  |  |
| 54 | 1. Employee Self-service | View employer contributions (insurance, pension, allowances) | REQ-PY-14 |  |  |  |
| 55 | 1. Employee Self-service | Download tax documents | REQ-PY-15 |  |  |  |
| 56 | 1. Employee Self-service | Dispute payroll errors (like over-deductions or missing bonuses by selecting payslip) | REQ-PY-16 |  |  |  |
| 57 | 1. Employee Self-service | Submit expense reimbursement claims | REQ-PY-17 |  |  |  |
| 58 | 1. Employee Self-service | Track the approval and payment status of my claims, disputes | REQ-PY-18 |  |  |  |
| 59 | 2. Operational Reports | Payroll specialist generate payroll reports by department | REQ-PY-38 | Organizational Structure (Cost Center/Entity) |  | BR 23 |
| 60 | 2. Operational Reports | Finance staff generate month-end and year-end payroll summaries | REQ-PY-29 |  |  | BR 23 |
| 61 | 2. Operational Reports | Finance staff generate reports about taxes, insurance contributions, and benefits, | REQ-PY-25 |  |  | BR 23 |
| 62 | 3. Disputes and claim approval/ rejection | Payroll Specialist view , Approve/Reject Disputes | REQ-PY-39 |  |  |  |
| 63 | 3. Disputes and claim approval/ rejection | Payroll manager confrim on Dispute Approval (Only Approved Disputes will reach him so he can decideto accept or reject,multi-step approval) | REQ-PY-40 |  |  |  |
| 64 | 3. Disputes and claim approval/ rejection | Finance staff get notified with approved Dispute and can view them | REQ-PY-41 |  |  |  |
| 65 | 3. Disputes and claim approval/ rejection | Payroll Specialist view , Approve/Reject Expense claims | REQ-PY-42 |  |  |  |
| 66 | 3. Disputes and claim approval/ rejection | Payroll manager confrim on Expense claims Approval (Only Approved claims will reach him so he can decide to accept or reject,multi-step approval) | REQ-PY-43 |  |  |  |
| 67 | 3. Disputes and claim approval/ rejection | Finance staff get notified with approved Expense claims and can view them | REQ-PY-44 |  |  |  |
| 68 | 4. Refund Process | Finance staff generate refund for Disputes on approval (status: pending until execeuted in payroll cycle) | REQ-PY-45 |  |  |  |
| 69 | 4. Refund Process | Finance staff generate refund for expense claims on approval (status: pending until execeuted in payroll cycle) | REQ-PY-46 |  |  |  |
| 70 | User Stories table | User Stories table | User Stories table | User Stories table | User Stories table | User Stories table |
| 71 | Payroll Configuration & Policy Setup | Payroll Configuration & Policy Setup | Assumptions | Payroll Period Approval – Frontend-Only Workflow |  |  |
| 72 | User Story ID | User Story Description | Assumptions | Payroll Period Approval – Frontend-Only Workflow |  |  |
| 73 | REQ-PY-1 | As a Payroll Specialist, I want to configure company-level payroll policies (e.g., basic salary types, misconduct penalties, leave policies, allowance) so that the system enforces organizational rules consistently. (create draft, edit draft,view all) | 1. paytype: monthly | 1. The Payroll Specialist views the payroll period on the screen |  |  |
| 74 | REQ-PY-2 | As a Payroll Specialist, I want to define pay grades, salary, and compensation limits so that managers and payroll specialists cannot exceed policy boundaries. (create draft, edit draft,view all) for department and position | 2. payroll execution: at end of the month | 2. The Payroll Specialist must explicitly choose Approve Period or Reject Period. If rejected, the user edits the period and reviews again. If approved, the system internally marks the period as approved (frontend state only). |  |  |
| 75 | REQ-PY-5 | As a Payroll Specialist, I want the system to define employee pay types (hourly, daily, weekly, monthly, contract-based) so that salaries are calculated according to the employment agreement.(create draft, edit draft,view all) | 3. FullTime only Employees | 3. The Create Payroll Run button stays disabled until: a payroll period is displayed, and the user has explicitly approved that period. |  |  |
| 76 | REQ-PY-7 | As a Payroll Specialist, I want to set allowances (e.g., transportation, housing, etc) so that employees are rewarded for special conditions. | 4. all and same allowances, taxes, insurances will be applied on employees | 4. Once the period is approved, the Create Payroll Run button becomes enabled. |  |  |
| 77 | REQ-PY-10 | As a legal & policy admin, I want to define tax rules and laws in the system (e.g., progressive tax rates, exemptions, thresholds) so that payroll always complies with current legislation.(create draft,draft,view all) | 5. You can now calculate gross salary since we included base salary | 5. When the user clicks Create Payroll Run, the frontend sends the approved period to the backend to create the payroll run. |  |  |
| 78 | REQ-PY-12 | As a legal & policy admin, I want to update legal rules when laws change, so that future payroll cycles are compliant without manual intervention. (edit ) |  | 6. The backend receives the already-approved period and creates the payroll run in draft status. |  |  |
| 79 | REQ-PY-15 | As a System Admin, I want to set company-wide settings (like pay dates, time zone, and currency) so payroll runs correctly. |  |  |  |  |
| 80 | REQ-PY-16 | As a System Admin, I want to back up data regularly so nothing is lost. |  |  |  |  |
| 81 | REQ-PY-18 | As a Payroll Manager, I want to approve payroll module configuration changes so that no unauthorized adjustments impact payroll calculations. ( Edit and approve any configuration done so far, and delete except insurance) |  |  |  |  |
| 82 | REQ-PY-19 | As a Payroll Specialist, I want to configure policies for signing bonuses, so that new hires are seamlessly incorporated into the company’s payroll system. (create draft, edit draft,view all) |  |  |  |  |
| 83 | REQ-PY-20 | As a Payroll Specialist, I want to configure resignation and termination benefits and their terms, so that the offboarding process for employees is seamless and legally compliant. (create draft, edit draft,view all) |  |  |  |  |
| 84 | REQ-PY-21 | As a Payroll Specialist, I want to configure insurance brackets (e.g., health, social, etc) with defined salary ranges and contribution percentages for both employer and employee, so that the system automatically applies the correct insurance deductions during payroll processing in compliance with policy and law.(create draft, edit draft,view all) |  |  |  |  |
| 85 | REQ-PY-22 | As an HR Manager, I want to review and update insurance bracket configurations when policies or regulations change, so that payroll calculations remain accurate, compliant, and reflect the most current insurance requirements. (Approve/ reject view,Edit, delete) |  |  |  |  |
| 86 | Payroll Processing & Execution |  |  |  |  |  |
| 87 | User Story ID | User Story Description |  |  |  |  |
| 88 | REQ-PY-1 | As a Payroll Specialist, I want the system to automatically calculate salaries, allowances, deductions, and contributions based on configured rules so that I don’t need to run calculations manually. |  |  |  |  |
| 89 | REQ-PY-2 | As a Payroll Specialist, I want the system to calculate prorated salaries (for mid-month hires, terminations) so that payments are accurate for partial periods. |  |  |  |  |
| 90 | REQ-PY-3 | As a Payroll Specialist, I want the system to auto-apply statutory rules (income tax, pension, insurance, labor law deductions) so that compliance is ensured without manual intervention. |  |  |  |  |
| 91 | REQ-PY-4 | As a Payroll Specialist, I want the system to generate draft payroll runs automatically at the end of each cycle so that I only need to review . |  |  |  |  |
| 92 | REQ-PY-5 | As a Payroll Specialist, I want the system to flag irregularities (e.g., sudden salary spikes, missing bank accounts, negative net pay) so that I can take required action. |  |  |  |  |
| 93 | REQ-PY-6 | As a Payroll Specialist, I want to review system-generated payroll results in a preview dashboard so that I can confirm accuracy before finalization. |  |  |  |  |
| 94 | REQ-PY-7 | As a Payroll Manager, I want to lock or freeze finalized payroll runs so that no unauthorized retroactive changes are made. |  |  |  |  |
| 95 | REQ-PY-8 | As a Payroll Specialist, I want to allow the system to automatically generate and distribute employee payslips (via PDF, email, or portal) so that staff can access their salary details securely. |  |  |  |  |
| 96 | REQ-PY-12 | As a Payroll Specialist, I want to send the payroll run for approval to Manager and Finance before finalization so that payments are not made without validation. |  |  |  |  |
| 97 | REQ-PY-15 | As Finance Staff, I want to approve payroll disbursements before execution, so that no incorrect payments are made. |  |  |  |  |
| 98 | REQ-PY-19 | As a Payroll Manager, I want the authority to unfreeze payrolls and give reason under exceptional circumstances so that legitimate corrections can still be made even after a payroll has been locked. |  |  |  |  |
| 99 | REQ-PY-20 | As a Payroll Manager, I want to resolve escalated irregularities reported by Payroll Specialists so that payroll exceptions are addressed at a higher decision level. |  |  |  |  |
| 100 | REQ-PY-22 | As a Payroll Manager, I want to approve payroll runs so that validation is ensured at the managerial level prior to distribution. |  |  |  |  |
| 101 | REQ-PY-23 | As a Payroll Specialist, I want the system to automatically process payroll initiation. |  |  |  |  |
| 102 | REQ-PY-24 | As a Payroll Specialist, I want to review and approve processed payroll initiation. |  |  |  |  |
| 103 | REQ-PY-26 | As a Payroll Specialist, I want to manually edit payroll initiation when needed. |  |  |  |  |
| 104 | REQ-PY-27 | As a Payroll Specialist, I want the system to automatically process signing bonuses. |  |  |  |  |
| 105 | REQ-PY-28 | As a Payroll Specialist, I want to review and approve processed signing bonuses. |  |  |  |  |
| 106 | REQ-PY-29 | As a Payroll Specialist, I want to manually edit signing bonuses when needed. |  |  |  |  |
| 107 | REQ-PY-30 | As a Payroll Specialist, I want the system to automatically process benefits upon resignation according to business rules & signed contracts. |  |  |  |  |
| 108 | REQ-PY-31 | As a Payroll Specialist, I want to review and approve processed benefits upon resignation. |  |  |  |  |
| 109 | REQ-PY-32 | As a Payroll Specialist, I want to manually edit benefits upon resignation when needed. |  |  |  |  |
| 110 | REQ-PY-33 | As a Payroll Specialist, I want the system to automatically process benefits upon termination according to business rules & signed contracts. |  |  |  |  |
| 111 | Payroll Tracking, Transparency & Employee Self-Service |  |  |  |  |  |
| 112 | User Story ID | User Story Description |  |  |  |  |
| 113 | REQ-PY-1 | As an Employee, I want to view and download my payslip online so that I can see my monthly salary |  |  |  |  |
| 114 | REQ-PY-2 | As an Employee, I want to see status and details of my payslip (paid, disputed) so that I know exactly where my salary is in the payroll process and can plan accordingly. |  |  |  |  |
| 115 | REQ-PY-3 | As an Employee, I want to see my base salary according to my employment contract (full-time, part-time, temporary, etc.), so that I know my standard monthly earnings. |  |  |  |  |
| 116 | REQ-PY-5 | As an Employee, I want to see compensation for unused or encashed leave days, so that I understand how my remaining leave converts into pay. |  |  |  |  |
| 117 | REQ-PY-7 | As an Employee, I want to see transportation or commuting compensation, so that I know my travel-related costs are covered. |  |  |  |  |
| 118 | REQ-PY-8 | As an Employee, I want to see detailed tax deductions (income tax, social contributions, etc.) along with the law or rule applied, so that I understand how my taxable salary is calculated. |  |  |  |  |
| 119 | REQ-PY-9 | As an Employee, I want to see insurance deductions (health, pension, unemployment, etc.) itemized, so that I know what protections are covered by my contributions. |  |  |  |  |
| 120 | REQ-PY-10 | As an Employee, I want to see any salary deductions due to misconduct or unapproved absenteeism, so that I know why part of my salary was reduced. |  |  |  |  |
| 121 | REQ-PY-11 | As an Employee, I want to see deductions for unpaid leave days, so that I understand how my time off affects my salary. |  |  |  |  |
| 122 | REQ-PY-13 | As an Employee, I want to access my salary history so that I can track payments over time. |  |  |  |  |
| 123 | REQ-PY-14 | As an Employee, I want to view employer contributions (insurance, pension, allowances) so that I know my full benefits. |  |  |  |  |
| 124 | REQ-PY-15 | As an Employee, I want to download tax documents (e.g., annual tax statement) so that I can use them for official purposes. |  |  |  |  |
| 125 | REQ-PY-16 | As an Employee, I want to dispute payroll errors (like over-deductions or missing bonuses), so that they are corrected promptly. |  |  |  |  |
| 126 | REQ-PY-17 | As an Employee, I want to submit expense reimbursement claims, so that I can recover money I spent on business purposes. |  |  |  |  |
| 127 | REQ-PY-18 | As an Employee, I want to track the approval and payment status of my claims and disputes, so that I know when I’ll be reimbursed. |  |  |  |  |
| 128 | REQ-PY-25 | As Finance Staff, I want to generate reports about taxes, insurance contributions, and benefits, so that accounting books are compliant. |  |  |  |  |
| 129 | REQ-PY-29 | As Finance Staff, I want to generate month-end and year-end payroll summaries, so that audits and reporting are simplified. |  |  |  |  |
| 130 | REQ-PY-38 | As a Payroll Specialist, I want to generate payroll reports by department, so that I can analyze salary distribution and ensure budget alignment. |  |  |  |  |
| 131 | REQ-PY-39 | As Payroll specialist , I want to approve/reject Disputes , so that it can be escalated to payroll manager in casse of approval. |  |  |  |  |
| 132 | REQ-PY-40 | As Payroll Manager, I want to confirm approval of Disputes , so that finance staff can be notified.(muti-step approval) |  |  |  |  |
| 133 | REQ-PY-41 | As Finance staff, I want to view and get notified with approved Disputes , so that adjusments can be done. |  |  |  |  |
| 134 | REQ-PY-42 | As Payroll specialist , I want to approve/reject expense claims, so that it can be escalated to payroll manager in casse of approval. |  |  |  |  |
| 135 | REQ-PY-43 | As Payroll Manager, I want to confirm approval of expense claims, so that finance staff can be notified. (muti-step approval) |  |  |  |  |
| 136 | REQ-PY-44 | As Finance staff, I want to view and get notified with approved expense claims, so that adjusments can be done. |  |  |  |  |
| 137 | REQ-PY-45 | As Finance staff I want to generate refund for Disputes on approval so that it will be included in next payroll cycle |  |  |  |  |
| 138 | REQ-PY-46 | As Finance staff, I want to generate refund fo Expense claims on approval so that it will be included in next payroll cycle |  |  |  |  |
| 139 | Business rules table | Business rules table |  |  |  |  |
| 140 | BR ID | BR Description |  |  |  |  |
| 141 | 1 | The system must require an active employment contract with a defined role, type (full-time, part-time, hourly, commission-based, etc.), start/end dates and salary basis before payroll can be processed. Local labor law (Egyptian labor law 2025) need to be followed. |  |  |  |  |
| 142 | 2 | The system must calculate base salary according to contract terms and role type. |  |  |  |  |
| 143 | 3 | Payroll must be processed within defined cycles (monthly,etc) per contract or region following the local laws. |  |  |  |  |
| 144 | 4 | The system must identify the minimum salary bracket(s) enforced through Local Labor Law. |  |  |  |  |
| 145 | 5 | The system must identify the payroll income taxes’ brackets enforced through Local Tax Law. |  |  |  |  |
| 146 | 6 | The system must support multiple tax components (e.g. income tax, exemptions). |  |  |  |  |
| 147 | 7 | The system must identify the social insurances’ brackets enforced through Social Insurance and Pensions Law. |  |  |  |  |
| 148 | 8 | The system must calculate employee and employer social insurance contributions according to the local Social Insurance and Pensions Law, with contribution percentages configurable. The same needs to be applied for the state-based Health Insurance system. Employee Insurance = GrossSalary * employee_percentage Employer Insurance = GrossSalary * employer_percentage |  |  |  |  |
| 149 | 9 | Payroll Structure must support base pay, allowances, deductions, and other variable pay elements |  |  |  |  |
| 150 | 10 | The system allows for multiple pay scales configurable by grade, department, or location. |  |  |  |  |
| 151 | 11 | The system must deduct pay for unpaid leave days based on daily/hourly salary calculations. |  |  |  |  |
| 152 | 17 | An auto-generated Payslip should be available through the system with a clear breakdown of components. |  |  |  |  |
| 153 | 18 | Payroll results needs to be reviewed by finance before payment file generation. |  |  |  |  |
| 154 | 20 | All payroll records must Supports local tax law customization (i.e. as per Egyptian labor law 2025 and other laws’ requirements). |  |  |  |  |
| 155 | 23 | The system must support issuing reports about standard payroll summary, tax reports, and pay slip history. |  |  |  |  |
| 156 | 31 | The system needs to have a breakdown. One proposed is: Payroll schemas, Payroll areas. The organization may select to activate, or edit some A. Payroll Area, which is the batch of people for which payroll runs at the same time, B. Payroll Schemas, which is the payroll logic (i.e. set of rules and operations that define how the payroll should be processed for employees, like the recipe/logic the payroll is composed of. Our Formula : [Net Salary =Gross Salary(base pay+ allowances) – Taxes – Social/ Health Insurance – Other Deductions.]) The system follows the two steps accordingly: ● Payroll Area picks the employees and period. ● Schema runs the payroll logic for that group. |  |  |  |  |
| 157 | 33 | The system must apply deductions for misconduct penalties (e.g., lateness, asset damage, disciplinary actions) as configured by HR policy, consistent with Egyptian |  |  |  |  |
| 158 | 34 | The system must ensure all deductions (taxes, insurance, penalties, unpaid leave, recovery) are applied after gross salary calculation and before net salary. |  |  |  |  |
| 159 | 35 | The system must calculate net salary as: Gross Salary – Taxes(Tax = % of Base Salary) – Social/Health Insurance |  |  |  |  |
| 160 | 36 | The system must store all calculation elements (salary base, allowances, taxes, deductions) for auditability and compliance. |  |  |  |  |
| 161 | 38 | The system must allow defining allowances with multiple types as part of the employment contract and add them to payroll as part of gross salary, defined per role or contract. |  |  |  |  |
| 162 | 39 | Allowance Structure must support and tracks different types (e.g. transportation, housing, meals, etc). |  |  |  |  |
| 163 | 46 | Employees are enrolled by default to allowances, insurance, and taxes during onboarding or annual enrollment window. (same for all) |  |  |  |  |
| 164 | 56 | The system must support signing bonuses as a distinct payroll component, configurable by contract terms (e.g., one-time,etc ), and subject to approval workflows. |  |  |  |  |
| 165 | 24 | Signing bonuses must be processed only for employees flagged as eligible in their contracts (linked through Employee Profile). |  |  |  |  |
| 166 | 28 | The system must ensure a signing bonus is disbursed only once unless explicitly authorized. |  |  |  |  |
| 167 | 25 | Any manual overrides for signing bonuses must require authorization. |  |  |  |  |
| 168 | 56 | Upon employee resignation, the system must automatically calculate: resignation-related entitlements (e.g., accrued leave payout, service completion benefits, pending allowances) according to contract and local labor law. And end-of-service benefits (gratuity, accrued leave encashment, pending allowances) according to company policy and labor law. |  |  |  |  |
| 169 | 26 | Termination benefits must not be processed until HR clearance and final approvals are completed. |  |  |  |  |
| 170 | 27 | Manual adjustments to termination payouts must require Payroll Specialist approval and full system logging. |  |  |  |  |
| 171 | 29 | Upon employee termination, the system must automatically calculate termination-related entitlements (e.g., severance pay, end-of-service gratuity, pending compensation) according to contract and local labor law. |  |  |  |  |
| 172 | 66 | Payroll must not be processed if an employee’s contract is expired, inactive, or suspended. |  |  |  |  |
| 173 | 30 | Payroll processing must support multi-step approval workflow: Payroll Specialist → Payroll Manager → Finance Department. |  |  |  |  |
| 174 | 59 | The system must generate gross-to-net breakdown reports for employees and management to validate calculations. |  |  |  |  |
| 175 | 60 | Misconduct penalties must not reduce salary below statutory minimum wages. |  |  |  |  |
| 176 | 63 | Any payroll initiation or modification (automatic or manual) must go through validation checks (e.g., contract active, no expired approvals, minimum wage compliance) before processing. |  |  |  |  |
| 177 | 64 | The system needs to be linked to the organization’s as well as the employees’ accounts to facilitate processing payroll. |  |  |  |  |
| 178 | The module must be integrated with other HRMS modules as the: ● Leaves Module: for cases of unapproved leaves, or for encashment of unused annual leave balance for termination. Such unused leaves must be either carried forward to the next fiscal year (if allowed) or converted into compensation, in line with Egyptian Labor Law 2025. Also, to factor in paid and unpaid leave deductions automatically applied based on leave rules. ● Time Management: to factor in working days/hours, overtime, and absence data directly. ● Onboarding, Recruitment & Off boarding Module: for sign on bonuses and severance pay and other related items due in either termination or resignation cases ● Employee Profile Module, to be linked to employee contracts and any related sign-on bonuses included. Any changes in contracts auto-update salary/payroll. | The module must be integrated with other HRMS modules as the: ● Leaves Module: for cases of unapproved leaves, or for encashment of unused annual leave balance for termination. Such unused leaves must be either carried forward to the next fiscal year (if allowed) or converted into compensation, in line with Egyptian Labor Law 2025. Also, to factor in paid and unpaid leave deductions automatically applied based on leave rules. ● Time Management: to factor in working days/hours, overtime, and absence data directly. ● Onboarding, Recruitment & Off boarding Module: for sign on bonuses and severance pay and other related items due in either termination or resignation cases ● Employee Profile Module, to be linked to employee contracts and any related sign-on bonuses included. Any changes in contracts auto-update salary/payroll. |  |  |  |  |
| 179 | Check these screenshots for proposed wireframes to get full idea on how the system should be | Check these screenshots for proposed wireframes to get full idea on how the system should be | Check these screenshots for proposed wireframes to get full idea on how the system should be | Check these screenshots for proposed wireframes to get full idea on how the system should be |  |  |

## Supplemental export (25 rows)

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

## Supplemental export (68 rows)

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
