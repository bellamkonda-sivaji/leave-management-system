import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

export enum WorkflowStage {
  PENDING_RM = 'pending_rm',
  PENDING_HR = 'pending_hr',
  COMPLETED = 'completed'
}

@Entity()
export class LeaveWorkflow {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  leaveRequestId: string;

  @Column({ default: false })
  reportingManagerApproval: boolean;

  @Column({ default: false })
  hrManagerApproval: boolean;

  @Column({ type: 'enum', enum: WorkflowStage, default: WorkflowStage.PENDING_RM })
  currentStage: WorkflowStage;

  @CreateDateColumn()
  createdAt: Date;
}
