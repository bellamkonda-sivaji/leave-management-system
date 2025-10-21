import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

export enum LeaveType {
  CASUAL = 'casual',
  SICK = 'sick',
  VACATION = 'vacation',
  MATERNITY = 'maternity'
}

export enum LeaveStatus {
  DRAFT = 'draft',
  PENDING_RM = 'pending_rm',
  PENDING_HR = 'pending_hr',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  CANCELLED = 'cancelled'
}

@Entity()
export class LeaveRequest {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  employeeId: string;

  @Column({ type: 'enum', enum: LeaveType })
  leaveType: LeaveType;

  @Column({ type: 'date' })
  startDate: Date;

  @Column({ type: 'date' })
  endDate: Date;

  @Column('int')
  totalDays: number;

  @Column({ type: 'text' })
  reason: string;

  @Column({ type: 'enum', enum: LeaveStatus, default: LeaveStatus.PENDING_RM })
  status: LeaveStatus;

  @CreateDateColumn()
  appliedAt: Date;

  @Column({ nullable: true })
  documents: string;
}
