import { DataSource } from 'typeorm';
import { Employee } from './src/entities/employee.entity';
import { LeaveRequest } from './src/entities/leave-request.entity';
import { LeaveApproval } from './src/entities/leave-approval.entity';
import { LeaveWorkflow } from './src/entities/leave-workflow.entity';
import * as dotenv from 'dotenv';
dotenv.config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || '3306'),
  username: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_DATABASE || 'leave_management',
  entities: [Employee, LeaveRequest, LeaveApproval, LeaveWorkflow],
  synchronize: true,
  migrations: ['dist/migrations/*.js'],
});
export default AppDataSource;
