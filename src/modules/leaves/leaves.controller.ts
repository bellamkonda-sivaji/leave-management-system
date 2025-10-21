import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  Get,
  Param,
  Delete,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { LeavesService } from './leaves.service';
import { ApiResponse } from '../../common/response.helper';

@Controller('leaves')
@UseGuards(JwtAuthGuard)
export class LeavesController {
  constructor(private svc: LeavesService) {}

  /**
   * Apply for a new leave
   */
  @Post()
  async apply(@Request() req, @Body() body) {
    if (!req.user) throw new UnauthorizedException('Invalid or missing JWT');
    const leave = await this.svc.apply(req.user.id, body);
    return ApiResponse.success('Leave applied successfully', leave);
  }

  /**
   * Get all leaves for the logged-in user
   */
  @Get()
  async myLeaves(@Request() req) {
    console.log('LeavesController.myLeaves called for user', req.user);
    if (!req.user) throw new UnauthorizedException('Invalid or missing JWT');

    const leaves = await this.svc.findMyLeaves(req.user.id);
    return ApiResponse.success('Leaves fetched successfully', leaves);
  }

  /**
   * Get details of a specific leave request by ID
   */
  @Get(':id')
  async get(@Param('id') id: string) {
    const leave = await this.svc.getById(id);
    return ApiResponse.success('Leave details fetched successfully', leave);
  }

  /**
   * Cancel a leave request by ID (only for owner)
   */
  @Delete(':id')
  async cancel(@Request() req, @Param('id') id: string) {
    if (!req.user) throw new UnauthorizedException('Invalid or missing JWT');
    const result = await this.svc.cancel(req.user.id, id);
    return ApiResponse.success('Leave cancelled successfully', result);
  }
}
