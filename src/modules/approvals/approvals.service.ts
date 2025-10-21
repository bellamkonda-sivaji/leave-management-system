import { Injectable, ForbiddenException, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LeaveRequest, LeaveStatus, LeaveType } from '../../entities/leave-request.entity';
import { LeaveApproval, ApproverType, ApprovalAction } from '../../entities/leave-approval.entity';
import { LeaveWorkflow, WorkflowStage } from '../../entities/leave-workflow.entity';
import { Repository } from 'typeorm';
import { EmployeesService } from '../employees/employees.service';

@Injectable()
export class ApprovalsService {
  constructor(
    @InjectRepository(LeaveRequest) private leaveRepo: Repository<LeaveRequest>,
    @InjectRepository(LeaveApproval) private approvalRepo: Repository<LeaveApproval>,
    @InjectRepository(LeaveWorkflow) private workflowRepo: Repository<LeaveWorkflow>,
    private employeesSvc: EmployeesService,
  ) {}

  async pendingApprovalsForUser(userId: string, role: string) {
    if (role === 'reporting_manager') {
      // find leaves pending for RM where user's id is reportingManagerId of employee
      const emps = await this.employeesSvc['repo']?.find ? [] : []; // placeholder note: repo private; in real impl add query; simplified for scaffold
      // For scaffold return all pending
      return this.leaveRepo.find({ where: { status: LeaveStatus.PENDING_RM }});
    } else if (role === 'hr_manager') {
      return this.leaveRepo.find({ where: { status: LeaveStatus.PENDING_HR }});
    } else {
      return [];
    }
  }

  private async ensureNotSelfApproval(approverId: string, leave: LeaveRequest) {
    if (approverId === leave.employeeId) throw new ForbiddenException('Self-approval not allowed');
  }

  async approve(approverId: string, leaveId: string, approverType: ApproverType, comments?: string) {
    const leave = await this.leaveRepo.findOne({ where: { id: leaveId }});
    if (!leave) throw new NotFoundException('Leave not found');
    await this.ensureNotSelfApproval(approverId, leave);

    const workflow = await this.workflowRepo.findOne({ where: { leaveRequestId: leaveId }});
    if (!workflow) throw new NotFoundException('Workflow not found');

    // RM approval first
    if (approverType === ApproverType.REPORTING_MANAGER) {
      if (workflow.currentStage !== WorkflowStage.PENDING_RM) throw new BadRequestException('Not in RM stage');
      workflow.reportingManagerApproval = true;
      workflow.currentStage = WorkflowStage.PENDING_HR;
      leave.status = LeaveStatus.PENDING_HR;
      await this.workflowRepo.save(workflow);
      await this.leaveRepo.save(leave);
      await this.approvalRepo.save(this.approvalRepo.create({
        leaveRequestId: leaveId,
        approverId,
        approverType,
        action: ApprovalAction.APPROVE,
        comments,
      }));
      return { ok: true };
    }

    if (approverType === ApproverType.HR_MANAGER) {
      if (workflow.currentStage !== WorkflowStage.PENDING_HR) throw new BadRequestException('Not in HR stage');
      workflow.hrManagerApproval = true;
      workflow.currentStage = WorkflowStage.COMPLETED;
      leave.status = LeaveStatus.APPROVED;
      await this.workflowRepo.save(workflow);
      await this.leaveRepo.save(leave);
      await this.approvalRepo.save(this.approvalRepo.create({
        leaveRequestId: leaveId,
        approverId,
        approverType,
        action: ApprovalAction.APPROVE,
        comments,
      }));
      return { ok: true };
    }
    throw new BadRequestException('Invalid approver type');
  }

  async reject(approverId: string, leaveId: string, approverType: ApproverType, comments?: string) {
    const leave = await this.leaveRepo.findOne({ where: { id: leaveId }});
    if (!leave) throw new NotFoundException('Leave not found');
    await this.ensureNotSelfApproval(approverId, leave);

    const workflow = await this.workflowRepo.findOne({ where: { leaveRequestId: leaveId }});
    if (!workflow) throw new NotFoundException('Workflow not found');

    // allow rejection in either stage if current stage matches approver
    if (approverType === ApproverType.REPORTING_MANAGER && workflow.currentStage === WorkflowStage.PENDING_RM) {
      leave.status = LeaveStatus.REJECTED;
      workflow.currentStage = WorkflowStage.COMPLETED;
      await this.leaveRepo.save(leave);
      await this.workflowRepo.save(workflow);
      await this.approvalRepo.save(this.approvalRepo.create({
        leaveRequestId: leaveId,
        approverId,
        approverType,
        action: ApprovalAction.REJECT,
        comments,
      }));
      return { ok: true };
    }
    if (approverType === ApproverType.HR_MANAGER && workflow.currentStage === WorkflowStage.PENDING_HR) {
      leave.status = LeaveStatus.REJECTED;
      workflow.currentStage = WorkflowStage.COMPLETED;
      await this.leaveRepo.save(leave);
      await this.workflowRepo.save(workflow);
      await this.approvalRepo.save(this.approvalRepo.create({
        leaveRequestId: leaveId,
        approverId,
        approverType,
        action: ApprovalAction.REJECT,
        comments,
      }));
      return { ok: true };
    }
    throw new BadRequestException('Invalid stage for rejection');
  }

  async history(leaveId: string) {
    const leave = await this.leaveRepo.findOne({ where: { id: leaveId }});
    if (!leave) throw new NotFoundException('Leave not found');
    const approvals = await this.approvalRepo.find({ where: { leaveRequestId: leaveId }});
    return { leaveRequest: leave, approvals };
  }
}
