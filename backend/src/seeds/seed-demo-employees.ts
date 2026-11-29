import { randomBytes, randomInt } from 'node:crypto';
import * as bcrypt from 'bcrypt';
import * as mongoose from 'mongoose';
import { EmployeeStatus, SystemRole } from '../employee-profile/enums/employee-profile.enums';
import { EmployeeProfile, EmployeeProfileSchema } from '../employee-profile/models/employee-profile.schema';
import { EmployeeSystemRole, EmployeeSystemRoleSchema } from '../employee-profile/models/employee-system-role.schema';

async function seedDemoEmployees() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('Set MONGODB_URI in backend/.env.');

  const { protocol, hostname, pathname } = new URL(uri);
  if (protocol !== 'mongodb:' || !['localhost', '127.0.0.1', '[::1]'].includes(hostname) || pathname.length < 2) {
    throw new Error('Use a local MongoDB URI with an explicit development database.');
  }

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });

  const profiles = mongoose.model(EmployeeProfile.name, EmployeeProfileSchema);
  const assignments = mongoose.model(EmployeeSystemRole.name, EmployeeSystemRoleSchema);

  for (const role of Object.values(SystemRole)) {
    if (role === SystemRole.JOB_CANDIDATE) continue;

    const email = role.toLowerCase().replace(/[^a-z]+/g, '.') + '@hr-demo.test';
    let profile = await profiles.findOne({ workEmail: email });
    if (!profile) {
      const password = randomBytes(15).toString('base64url');
      const [firstName, ...lastName] = role.split(' ');
      profile = await profiles.create({
        firstName,
        lastName: lastName.join(' ') || 'Demo',
        fullName: role,
        personalEmail: email,
        workEmail: email,
        employeeNumber: 'EMP-DEMO-' + randomBytes(6).toString('hex').toUpperCase(),
        nationalId: '9' + randomInt(1_000_000_000_000, 9_999_999_999_999),
        dateOfHire: new Date(),
        status: EmployeeStatus.ACTIVE,
        password: await bcrypt.hash(password, 10),
      });
      console.log(role + '\t' + email + '\t' + password);
    } else {
      if (!profile.employeeNumber.startsWith('EMP-DEMO-')) {
        throw new Error('Demo email is already in use: ' + email);
      }
      console.log(role + '\t' + email + '\t(existing password)');
    }

    await assignments.updateOne(
      { employeeProfileId: profile._id, roles: [role], isActive: true },
      { $setOnInsert: { permissions: [] } },
      { upsert: true, runValidators: true },
    );
  }
}

seedDemoEmployees()
  .catch((error: Error) => {
    console.error('Demo employee seeding failed:', error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
