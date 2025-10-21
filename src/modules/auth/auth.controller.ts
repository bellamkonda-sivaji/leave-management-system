import {
  Body,
  Controller,
  Post,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { EmployeesService } from '../employees/employees.service';
import { EmployeeRole } from '../../entities/employee-role.enum';
import { ApiResponse } from '../../common/response.helper';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly employeesService: EmployeesService,
  ) {}

  /**
   * Register a new employee (bcrypt password encryption)
   */
  @Post('register')
  async register(
    @Body()
    body: {
      employeeCode: string;
      name: string;
      email: string;
      department: string;
      role?: EmployeeRole;
      reportingManagerId?: string;
      joinDate: string;
      password?: string;
    },
  ) {
    const existing = await this.employeesService.findByEmail(body.email);
    if (existing) {
      throw new BadRequestException('User with this email already exists');
    }

    const emp = await this.employeesService.create({
      employeeCode: body.employeeCode,
      name: body.name,
      email: body.email,
      department: body.department,
      role: body.role || EmployeeRole.EMPLOYEE,
      reportingManagerId: body.reportingManagerId || null,
      joinDate: new Date(body.joinDate),
      password: body.password || 'password',
    });

    delete emp.password;
    return ApiResponse.success('User registered successfully', emp);
  }

  /**
   * Login only if email exists and password is correct
   */
  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    const user = await this.authService.validateUser(body.email, body.password);
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const token =  await this.authService.login(user);
    console.log("token",token)
    return ApiResponse.success('Login successful', token);
  }
}
