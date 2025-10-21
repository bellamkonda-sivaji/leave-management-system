import { Injectable,UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { EmployeesService } from '../employees/employees.service';

@Injectable()
export class AuthService {
  
  constructor(
    private readonly jwtService: JwtService,
    private readonly employeesService: EmployeesService,
  ) {}

  /**
   * Validate user credentials (compare hashed passwords)
   */
  
  async validateUser(email: string, pass: string) {
    console.log('JWT_SECRET in auth:', process.env.JWT_SECRET);

    const user = await this.employeesService.findByEmail(email);
    if (!user || !user.password)
      throw new UnauthorizedException('Invalid credentials');

    const match = await bcrypt.compare(pass, user.password);
    if (match) {
      delete user.password;
      return user;
    }
    return null;
  }

  /**
   * Generate JWT access token
   */
  async login(user: any) {
    const payload = { sub: user.id, role: user.role, email: user.email };
    const token = this.jwtService.sign(payload)
     console.log('🔑 JWT_SECRET used to SIGN:', process.env.JWT_SECRET,token);
    return {
      access_token: token,
    };
  }
}
