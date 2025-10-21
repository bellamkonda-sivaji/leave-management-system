import {
  Controller,
  UseGuards,
  Request,
  Get,
  Post,
  Param,
  Body,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ApprovalsService } from './approvals.service';
import { ApproverType } from '../../entities/leave-approval.entity';
import { ApiResponse } from '../../common/response.helper';

@Controller('approvals')
@UseGuards(JwtAuthGuard)
export class ApprovalsController {
  constructor(private svc: ApprovalsService) {}

  /**
   * Get all pending approvals for the logged-in user
   */
  @Get('pending')
  async pending(@Request() req) {
    if (!req.user) throw new UnauthorizedException('Invalid or missing JWT');
    const approvals = await this.svc.pendingApprovalsForUser(req.user.id, req.user.role);
    return ApiResponse.success('Pending approvals fetched successfully', approvals);
  }

  /**
   * Approve a leave request
   */
  @Post('/leaves/:id/approve')
  async approve(
    @Request() req,
    @Param('id') id: string,
    @Body() body: { approverType: ApproverType; comments?: string },
  ) {
    if (!req.user) throw new UnauthorizedException('Invalid or missing JWT');
    const result = await this.svc.approve(
      req.user.id,
      id,
      body.approverType,
      body.comments,
    );
    return ApiResponse.success('Leave approved successfully', result);
  }

  /**
   * Reject a leave request
   */
  @Post('/leaves/:id/reject')
  async reject(
    @Request() req,
    @Param('id') id: string,
    @Body() body: { approverType: ApproverType; comments?: string },
  ) {
    if (!req.user) throw new UnauthorizedException('Invalid or missing JWT');
    const result = await this.svc.reject(
      req.user.id,
      id,
      body.approverType,
      body.comments,
    );
    return ApiResponse.success('Leave rejected successfully', result);
  }

  /**
   * Get the approval history for a specific leave
   */
  @Get('/leaves/:id/approval-history')
  async history(@Param('id') id: string) {
    const history = await this.svc.history(id);
    return ApiResponse.success('Leave approval history fetched successfully', history);
  }
}
