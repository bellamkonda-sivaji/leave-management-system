import { Injectable, BadRequestException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LeaveRequest, LeaveStatus, LeaveType } from '../../entities/leave-request.entity';
import { LeaveWorkflow, WorkflowStage } from '../../entities/leave-workflow.entity';
import { LeaveApproval, ApproverType, ApprovalAction } from '../../entities/leave-approval.entity';
import { Repository } from 'typeorm';
import { EmployeesService } from '../employees/employees.service';

@Injectable()
export class LeavesService {
  constructor(
    @InjectRepository(LeaveRequest) private leaveRepo: Repository<LeaveRequest>,
    @InjectRepository(LeaveWorkflow) private workflowRepo: Repository<LeaveWorkflow>,
    @InjectRepository(LeaveApproval) private approvalRepo: Repository<LeaveApproval>,
    private employeesService: EmployeesService,
  ) {}

  async apply(employeeId: string, dto: any) {
    // basic validations
    const start = new Date(dto.startDate);
    const end = new Date(dto.endDate);
    if (start > end) throw new BadRequestException('startDate cannot be after endDate');
    const today = new Date(); today.setHours(0,0,0,0);
    if (start < today) throw new BadRequestException('Cannot apply for past dates');

    const totalDays = Math.ceil((end.getTime() - start.getTime()) / (1000*60*60*24)) + 1;
    if (dto.leaveType === LeaveType.CASUAL && totalDays < 1) throw new BadRequestException('Casual leave notice period violated');

    // sick leave medical certificate rule
    if (dto.leaveType === LeaveType.SICK && totalDays > 3 && !dto.documents) {
      throw new BadRequestException('Medical certificate required for sick leave > 3 days');
    }

    // create leave
    const leave = this.leaveRepo.create({
      employeeId,
      leaveType: dto.leaveType,
      startDate: dto.startDate,
      endDate: dto.endDate,
      totalDays,
      reason: dto.reason,
      status: LeaveStatus.PENDING_RM,
      documents: dto.documents || null,
    });
    const saved = await this.leaveRepo.save(leave);
    // create workflow
    await this.workflowRepo.save(this.workflowRepo.create({ leaveRequestId: saved.id }));
    return saved;
  }

  async findMyLeaves(employeeId: string) {
    return this.leaveRepo.find({ where: { employeeId } });
  }

  async getById(id: string) {
    const l = await this.leaveRepo.findOne({ where: { id }});
    if (!l) throw new NotFoundException('Leave not found');
    return l;
  }

  async cancel(employeeId: string, id: string) {
    const leave = await this.getById(id);
    if (leave.employeeId !== employeeId) throw new ForbiddenException('Not allowed');
    if (leave.status !== LeaveStatus.PENDING_RM) throw new BadRequestException('Only pending leaves can be cancelled');
    leave.status = LeaveStatus.CANCELLED;
    return this.leaveRepo.save(leave);
  }
}
