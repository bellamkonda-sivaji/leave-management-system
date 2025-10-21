import { Controller, Get } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LeaveRequest } from '../../entities/leave-request.entity';

@Controller('admin')
export class AdminController {
  constructor(@InjectRepository(LeaveRequest) private repo: Repository<LeaveRequest>) {}

  @Get('leave-summary')
  async leaveSummary() {
    // simple department-wise stats
    const all = await this.repo.find();
    const byDept = {};
    for (const l of all) {
      byDept[l.leaveType] = (byDept[l.leaveType] || 0) + 1;
    }
    return { total: all.length, byType: byDept };
  }

  @Get('pending-approvals')
  async pending() {
    // use in the file that calls repo.find(...)
return this.repo.find({ where: { status: 'pending_rm'} as any });
  }
}
