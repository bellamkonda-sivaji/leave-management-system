import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

export enum ApproverType {
  REPORTING_MANAGER = 'reporting_manager',
  HR_MANAGER = 'hr_manager'
}
export enum ApprovalAction {
  APPROVE = 'approve',
  REJECT = 'reject'
}

@Entity()
export class LeaveApproval {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  leaveRequestId: string;

  @Column()
  approverId: string;

  @Column({ type: 'enum', enum: ApproverType })
  approverType: ApproverType;

  @Column({ type: 'enum', enum: ApprovalAction })
  action: ApprovalAction;

  @Column({ type: 'text', nullable: true })
  comments: string;

  @CreateDateColumn()
  timestamp: Date;
}
