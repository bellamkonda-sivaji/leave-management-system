import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LeaveRequest } from '../../entities/leave-request.entity';
import { LeaveApproval } from '../../entities/leave-approval.entity';
import { LeaveWorkflow } from '../../entities/leave-workflow.entity';
import { ApprovalsService } from './approvals.service';
import { ApprovalsController } from './approvals.controller';
import { LeavesModule } from '../leaves/leaves.module';
import { EmployeesModule } from '../employees/employees.module';

@Module({
  imports: [TypeOrmModule.forFeature([LeaveRequest, LeaveApproval, LeaveWorkflow]), LeavesModule, EmployeesModule],
  providers: [ApprovalsService],
  controllers: [ApprovalsController],
})
export class ApprovalsModule {}
