import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import { EmployeeProfileSchema } from './models/employee-profile.schema';
import { EmployeeSystemRoleSchema } from './models/employee-system-role.schema';

export async function runEmployeeSeeder(
  connection: mongoose.Connection,
) {
  /* ===================== MODELS ===================== */
  const EmployeeProfileModel = connection.model('EmployeeProfile', EmployeeProfileSchema);
  const EmployeeSystemRoleModel = connection.model('EmployeeSystemRole', EmployeeSystemRoleSchema);
  
  console.log('--- Seeding Employee Profiles ---');
  EmployeeProfileModel.deleteMany({});
  EmployeeSystemRoleModel.deleteMany({});

  const saltRounds = 10;
  const defaultPassword = await bcrypt.hash('123456', saltRounds);
  const now = new Date();

  /* ===================== EMPLOYEE PROFILES WITH ROLES ===================== */
  const employees = [
    // HR_ADMIN
    {
      profile: {
        firstName: "HR",
        lastName: "Admin",
        fullName: "HR Admin",
        nationalId: "10000000000001",
        personalEmail: "hradmin.personal@example.com",
        workEmail: "hradmin@example.com",
        password: defaultPassword,
        gender: "MALE",
        maritalStatus: "SINGLE",
        employeeNumber: "EMP-HR-ADMIN-001",
        dateOfHire: now,
        status: "ACTIVE",
        statusEffectiveFrom: now,
        contractType: "FULL_TIME_CONTRACT",
        workType: "FULL_TIME",
      },
      role: ["HR Admin"]
    },
    // SYSTEM_ADMIN
    {
      profile: {
        firstName: "System",
        lastName: "Admin",
        fullName: "System Admin",
        nationalId: "10000000000002",
        personalEmail: "sysadmin.personal@example.com",
        workEmail: "sysadmin@example.com",
        password: defaultPassword,
        gender: "MALE",
        maritalStatus: "MARRIED",
        employeeNumber: "EMP-SYS-ADMIN-002",
        dateOfHire: now,
        status: "ACTIVE",
        statusEffectiveFrom: now,
        contractType: "FULL_TIME_CONTRACT",
        workType: "FULL_TIME",
      },
      role: ["System Admin"]
    },
    // DEPARTMENT_HEAD
    {
      profile: {
        firstName: "Dept",
        lastName: "Head",
        fullName: "Dept Head",
        nationalId: "10000000000003",
        personalEmail: "depthead.personal@example.com",
        workEmail: "depthead@example.com",
        password: defaultPassword,
        gender: "MALE",
        maritalStatus: "SINGLE",
        employeeNumber: "EMP-DEPT-HEAD-003",
        dateOfHire: now,
        status: "ACTIVE",
        statusEffectiveFrom: now,
        contractType: "FULL_TIME_CONTRACT",
        workType: "FULL_TIME",
      },
      role: ["department head"]
    },
    // DEPARTMENT_EMPLOYEE
    {
      profile: {
        firstName: "Dept",
        lastName: "Employee",
        fullName: "Dept Employee",
        nationalId: "10000000000004",
        personalEmail: "deptemp.personal@example.com",
        workEmail: "deptemp@example.com",
        password: defaultPassword,
        gender: "FEMALE",
        maritalStatus: "MARRIED",
        employeeNumber: "EMP-DEPT-EMP-004",
        dateOfHire: now,
        status: "ACTIVE",
        statusEffectiveFrom: now,
        contractType: "FULL_TIME_CONTRACT",
        workType: "FULL_TIME",
      },
      role: ["department employee"]
    },
    // HR_MANAGER
    {
      profile: {
        firstName: "HR",
        lastName: "Manager",
        fullName: "HR Manager",
        nationalId: "10000000000005",
        personalEmail: "hrmanager.personal@example.com",
        workEmail: "hrmanager@example.com",
        password: defaultPassword,
        gender: "FEMALE",
        maritalStatus: "SINGLE",
        employeeNumber: "EMP-HR-MGR-005",
        dateOfHire: now,
        status: "ACTIVE",
        statusEffectiveFrom: now,
        contractType: "FULL_TIME_CONTRACT",
        workType: "FULL_TIME",
      },
      role: ["HR Manager"]
    },
    // HR_EMPLOYEE
    {
      profile: {
        firstName: "HR",
        lastName: "Employee",
        fullName: "HR Employee",
        nationalId: "10000000000006",
        personalEmail: "hremployee.personal@example.com",
        workEmail: "hremployee@example.com",
        password: defaultPassword,
        gender: "MALE",
        maritalStatus: "MARRIED",
        employeeNumber: "EMP-HR-EMP-006",
        dateOfHire: now,
        status: "ACTIVE",
        statusEffectiveFrom: now,
        contractType: "FULL_TIME_CONTRACT",
        workType: "FULL_TIME",
      },
      role: ["HR Employee"]
    },
    // PAYROLL_SPECIALIST
    {
      profile: {
        firstName: "Payroll",
        lastName: "Specialist",
        fullName: "Payroll Specialist",
        nationalId: "10000000000007",
        personalEmail: "payrollspec.personal@example.com",
        workEmail: "payrollspec@example.com",
        password: defaultPassword,
        gender: "FEMALE",
        maritalStatus: "SINGLE",
        employeeNumber: "EMP-PAY-SPEC-007",
        dateOfHire: now,
        status: "ACTIVE",
        statusEffectiveFrom: now,
        contractType: "FULL_TIME_CONTRACT",
        workType: "FULL_TIME",
      },
      role: ["Payroll Specialist"]
    },
    // PAYROLL_MANAGER
    {
      profile: {
        firstName: "Payroll",
        lastName: "Manager",
        fullName: "Payroll Manager",
        nationalId: "10000000000008",
        personalEmail: "payrollmgr.personal@example.com",
        workEmail: "payrollmgr@example.com",
        password: defaultPassword,
        gender: "MALE",
        maritalStatus: "MARRIED",
        employeeNumber: "EMP-PAY-MGR-008",
        dateOfHire: now,
        status: "ACTIVE",
        statusEffectiveFrom: now,
        contractType: "FULL_TIME_CONTRACT",
        workType: "FULL_TIME",
      },
      role: ["Payroll Manager"]
    },
    // LEGAL_POLICY_ADMIN
    {
      profile: {
        firstName: "Legal",
        lastName: "Admin",
        fullName: "Legal Admin",
        nationalId: "10000000000009",
        personalEmail: "legaladmin.personal@example.com",
        workEmail: "legaladmin@example.com",
        password: defaultPassword,
        gender: "FEMALE",
        maritalStatus: "SINGLE",
        employeeNumber: "EMP-LEGAL-009",
        dateOfHire: now,
        status: "ACTIVE",
        statusEffectiveFrom: now,
        contractType: "FULL_TIME_CONTRACT",
        workType: "FULL_TIME",
      },
      role: ["Legal & Policy Admin"]
    },
    // RECRUITER
    {
      profile: {
        firstName: "Recruiter",
        lastName: "Staff",
        fullName: "Recruiter Staff",
        nationalId: "10000000000010",
        personalEmail: "recruiter.personal@example.com",
        workEmail: "recruiter@example.com",
        password: defaultPassword,
        gender: "MALE",
        maritalStatus: "SINGLE",
        employeeNumber: "EMP-RECRUIT-010",
        dateOfHire: now,
        status: "ACTIVE",
        statusEffectiveFrom: now,
        contractType: "FULL_TIME_CONTRACT",
        workType: "FULL_TIME",
      },
      role: ["Recruiter"]
    },
    // FINANCE_STAFF
    {
      profile: {
        firstName: "Finance",
        lastName: "Staff",
        fullName: "Finance Staff",
        nationalId: "10000000000011",
        personalEmail: "finance.personal@example.com",
        workEmail: "finance@example.com",
        password: defaultPassword,
        gender: "FEMALE",
        maritalStatus: "MARRIED",
        employeeNumber: "EMP-FINANCE-011",
        dateOfHire: now,
        status: "ACTIVE",
        statusEffectiveFrom: now,
        contractType: "FULL_TIME_CONTRACT",
        workType: "FULL_TIME",
      },
      role: ["Finance Staff"]
    },
    // JOB_CANDIDATE (not an employee, but for completeness)
    {
      profile: {
        firstName: "Job",
        lastName: "Candidate",
        fullName: "Job Candidate",
        nationalId: "10000000000012",
        personalEmail: "candidate.personal@example.com",
        workEmail: "candidate@example.com",
        password: defaultPassword,
        gender: "MALE",
        maritalStatus: "SINGLE",
        employeeNumber: "EMP-CANDIDATE-012",
        dateOfHire: now,
        status: "ACTIVE",
        statusEffectiveFrom: now,
        contractType: "FULL_TIME_CONTRACT",
        workType: "FULL_TIME",
      },
      role: ["Job Candidate"]
    }
  ];

  const createdEmployees = [];

  for (const { profile, role } of employees) {
    let existingEmployee = await EmployeeProfileModel.findOne({
      $or: [
        { employeeNumber: profile.employeeNumber },
        { nationalId: profile.nationalId },
        { personalEmail: profile.personalEmail }
      ]
    });

    if (!existingEmployee) {
      const employee = await EmployeeProfileModel.create(profile);
      createdEmployees.push({ employee, role });
      console.log(`Created ${role[0]}: ${employee.fullName} (${employee.employeeNumber})`);
    } else {
      console.log(`Already exists: ${existingEmployee.fullName} (${existingEmployee.employeeNumber})`);
      createdEmployees.push({ employee: existingEmployee, role });
    }
  }

  /* ===================== EMPLOYEE SYSTEM ROLES ===================== */
  console.log('--- Seeding Employee System Roles ---');

  for (const { employee, role } of createdEmployees) { 
    let existingRole = await EmployeeSystemRoleModel.findOne({ 
      employeeProfileId: employee._id 
    });

    if (!existingRole) { 
      const roleDoc = new EmployeeSystemRoleModel({
        employeeProfileId: employee._id, 
        roles: role, 
        permissions: [], 
        isActive: true, 
        createdAt: now, 
        updatedAt: now 
      });

      await roleDoc.save();
      console.log(`✓ Created ${role[0]} role for: ${employee.fullName}`); 
    } else { 
      console.log(`✓ Role already exists for: ${employee.fullName} (${role[0]})`); 
    } 
  }

  console.log('--- Employee Seeding Completed ---');
  
  // Summary
  console.log('\n=== LOGIN CREDENTIALS SUMMARY ===');
  console.log('All passwords: 123456');
  console.log('Work emails:');
  for (const { employee, role } of createdEmployees) {
    console.log(`  ${role[0].padEnd(25)}: ${employee.workEmail}`);
  }
}