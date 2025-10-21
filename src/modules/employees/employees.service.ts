import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Employee } from '../../entities/employee.entity';
import { EmployeeRole } from '../../entities/employee-role.enum';
import * as bcrypt from 'bcrypt';

@Injectable()
export class EmployeesService {
  findById(employeeId: string) {
    throw new Error('Method not implemented.');
  }
  constructor(@InjectRepository(Employee) private repo: Repository<Employee>) {}

  async create(dto: Partial<Employee>) {
    const password = dto.password
      ? await bcrypt.hash(dto.password, 10)
      : await bcrypt.hash('password', 10);

    const emp = this.repo.create({ ...dto, password });

    try {
      return await this.repo.save(emp);
    } catch (error) {
      if (error.code === '23505') {
        const existing = await this.findByEmail(dto.email);
        if (!existing) {
          console.warn(`⚠️ Duplicate detected but user not found: ${dto.email}`);
          return null;
        }
        console.warn(`⚠️ Duplicate email skipped: ${dto.email}`);
        return existing;
      }
      throw error;
    }
  }

  findByEmail(email: string) {
    return this.repo.findOne({
      where: { email },
      select: ['id', 'email', 'role','password', 'employeeCode', 'name', 'department'],
    });
  }

  async getMyBalance(employeeId: string) {
    //  Static leave balance (mock data)
    return {
      casualLeave: { total: 12, used: 2, remaining: 10 },
      sickLeave: { total: 10, used: 1, remaining: 9 },
      vacationLeave: { total: 18, used: 5, remaining: 13 },
    };
  }

  async adminSeedSample() {
    const employees = [
      {
        employeeCode: 'EMP001',
        name: 'Priya Sharma',
        email: 'priya@example.com',
        department: 'Engineering',
        role: EmployeeRole.REPORTING_MANAGER,
        joinDate: new Date(),
        password: 'password',
      },
      {
        employeeCode: 'EMP002',
        name: 'Amit Gupta',
        email: 'amit.hr@example.com',
        department: 'HR',
        role: EmployeeRole.HR_MANAGER,
        joinDate: new Date(),
        password: 'password',
      },
      {
        employeeCode: 'EMP003',
        name: 'Rohit Singh',
        email: 'rohit@example.com',
        department: 'Engineering',
        role: EmployeeRole.EMPLOYEE,
        joinDate: new Date(),
        password: 'password',
      },
    ];

    const created = [];

    for (const e of employees) {
      const emp = await this.create(e);
      if (emp) created.push(emp);
    }

    return created;
  }
}
