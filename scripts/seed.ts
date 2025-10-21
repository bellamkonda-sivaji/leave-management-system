
import 'reflect-metadata';
import { AppDataSource } from '../ormconfig';
import { Employee } from '../src/entities/employee.entity';
import { EmployeeRole } from '../src/entities/employee-role.enum';

import * as bcrypt from 'bcrypt';

async function run() {
  await AppDataSource.initialize();
  const repo = AppDataSource.getRepository(Employee);
  const count = await repo.count();
  if (count) {
    console.log('already seeded');
    process.exit(0);
  }
  const users = [
    { employeeCode: 'EMP001', name: 'Priya Sharma', email: 'priffya@example.com', department: 'Engineering', role: EmployeeRole.REPORTING_MANAGER },
    { employeeCode: 'EMP002', name: 'Amit Gupta', email: 'amgit.hr@example.com', department: 'HR', role: EmployeeRole.HR_MANAGER },
    { employeeCode: 'EMP003', name: 'Rohit Singh', email: 'rgohit@example.com', department: 'Engineering', role: EmployeeRole.EMPLOYEE },
  ];
  for (const u of users) {
    const p = await bcrypt.hash('password', 10);
    const ent = repo.create({ ...u, joinDate: new Date(), password: p });
    await repo.save(ent);
  }
  console.log('seeded');
  process.exit(0);
}
run();
