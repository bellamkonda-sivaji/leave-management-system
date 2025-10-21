import { Test, TestingModule } from '@nestjs/testing';
import { ApprovalsService } from '../src/modules/approvals/approvals.service';
import { LeavesService } from '../src/modules/leaves/leaves.service';
import { EmployeesService } from '../src/modules/employees/employees.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { LeaveRequest } from '../src/entities/leave-request.entity';
import { LeaveApproval } from '../src/entities/leave-approval.entity';
import { LeaveWorkflow } from '../src/entities/leave-workflow.entity';
import { Employee } from '../src/entities/employee.entity';

describe('LeaveApprovalService - unit test', () => {
  let approvalsService: ApprovalsService;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ApprovalsService,
        LeavesService,
        EmployeesService,
        // Mock all repositories used by services
        {
          provide: getRepositoryToken(LeaveRequest),
          useValue: { find: jest.fn(), findOne: jest.fn(), save: jest.fn() },
        },
        {
          provide: getRepositoryToken(LeaveApproval),
          useValue: { find: jest.fn(), findOne: jest.fn(), save: jest.fn() },
        },
        {
          provide: getRepositoryToken(LeaveWorkflow),
          useValue: { find: jest.fn(), findOne: jest.fn(), save: jest.fn() },
        },
        {
          provide: getRepositoryToken(Employee),
          useValue: { find: jest.fn(), findOne: jest.fn(), save: jest.fn(), count: jest.fn() },
        },
      ],
    }).compile();

    approvalsService = module.get<ApprovalsService>(ApprovalsService);
  });

  it('should be defined', () => {
    expect(approvalsService).toBeDefined();
  });
});
