import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Employee } from './entities/employee.entity';
import { LeaveRequest } from './entities/leave-request.entity';
import { LeaveApproval } from './entities/leave-approval.entity';
import { LeaveWorkflow } from './entities/leave-workflow.entity';
import { AuthModule } from './modules/auth/auth.module';
import { EmployeesModule } from './modules/employees/employees.module';
import { LeavesModule } from './modules/leaves/leaves.module';
import { ApprovalsModule } from './modules/approvals/approvals.module';
import { AdminModule } from './modules/admin/admin.module';



@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT || 5432),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_DATABASE || 'leave_management',
      entities: [Employee, LeaveRequest, LeaveApproval, LeaveWorkflow],
      synchronize: true,
    }),
    AuthModule,
    EmployeesModule,
    LeavesModule,
    ApprovalsModule,
    AdminModule,
  ]
})
export class AppModule {}
