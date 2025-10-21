import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { EmployeeRole } from './employee-role.enum';


@Entity()
export class Employee {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true }) // ✅ Unique employee code
  employeeCode: string;

  @Column()
  name: string;

  @Column({ unique: true }) // ✅ Unique email constraint
  email: string;

  @Column()
  department: string;

  @Column({
    type: 'enum',
    enum: EmployeeRole,
    default: EmployeeRole.EMPLOYEE,
  })
  role: EmployeeRole;

  @Column({ nullable: true })
  reportingManagerId: string;

  @Column({ type: 'date' })
  joinDate: Date;

  @Column({ select: false }) // hides password from queries by default
  password: string;
}
