import { Controller, Post, Get, UseGuards, Request } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ApiResponse } from '../../common/response.helper';

@Controller('employees')
export class EmployeesController {
  constructor(private readonly svc: EmployeesService) {}

  //  Seed sample employees safely
  @Post('seed')
  async seed() {
    const seeded = (await this.svc.adminSeedSample()).filter(Boolean);
    return ApiResponse.success( 'Employees seeded successfully',
      {
      total: seeded.length,
      employees: seeded.map((e) => ({
        id: e.id,
        employeeCode: e.employeeCode,
        name: e.name,
        email: e.email,
        role: e.role,
        department: e.department,
      }))
    }
    );  }

  //  Get logged-in employee's leave balance
  
 @UseGuards(JwtAuthGuard)
  @Get('me/leave-balance')
  async myBalance(@Request() req) {
    console.log('JWT Payload:', req.user);
    const balance = await this.svc.getMyBalance(req.user.id);
    return ApiResponse.success('Leave balance fetched successfully', balance);
  }
}
