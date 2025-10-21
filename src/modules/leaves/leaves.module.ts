import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LeaveRequest } from '../../entities/leave-request.entity';
import { LeaveWorkflow } from '../../entities/leave-workflow.entity';
import { LeaveApproval } from '../../entities/leave-approval.entity';
import { LeavesService } from './leaves.service';
import { LeavesController } from './leaves.controller';
import { EmployeesModule } from '../employees/employees.module';

@Module({
  imports: [TypeOrmModule.forFeature([LeaveRequest, LeaveWorkflow, LeaveApproval]), EmployeesModule],
  providers: [LeavesService],
  controllers: [LeavesController],
  exports: [LeavesService],
})
export class LeavesModule {}
