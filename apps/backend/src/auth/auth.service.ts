import { Injectable, Logger, OnModuleInit, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService implements OnModuleInit {
  private readonly logger = new Logger(AuthService.name);
  
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
  ) {}
  
  async onModuleInit() {
    const email = process.env.ADMIN_SEED_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_SEED_PASSWORD;
    if (!email || !password || password.length < 10) return;
    try {
      const existing = await this.usersService.findByEmail(email);
      void existing; { // always reseed/reset admin from env
        const passwordHash = await bcrypt.hash(password, 12);
        await this.usersService.createAdmin({ email, name: process.env.ADMIN_SEED_NAME || 'AstrumPropel Super Admin', passwordHash, role: 'SUPER_ADMIN', active: true });
        this.logger.log('Seeded Super Admin from env');
      }
    } catch (error) {
      this.logger.error('Admin seed failed', error instanceof Error ? error.stack : String(error));
    }
  }
  
  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmail(dto.email);
    if (!user) {
      throw new UnauthorizedException('Invalid email or password.');
    }
    
    const passwordValid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!passwordValid) {
      throw new UnauthorizedException('Invalid email or password.');
    }
    
    const userId = String(user._id);
    const payload = { sub: userId, email: user.email, role: user.role };
    const accessToken = await this.jwtService.signAsync(payload);
    const refreshToken = await this.jwtService.signAsync(payload, {
      secret: this.config.get<string>('JWT_REFRESH_SECRET') || 'dev-only-refresh-secret-change-in-env',
      expiresIn: this.config.get<string>('JWT_REFRESH_EXPIRES_IN') || '14d',
    });
    
    const refreshTokenHash = await bcrypt.hash(refreshToken, 10);
    await this.usersService.updateRefreshTokenHash(userId, refreshTokenHash);
    await this.usersService.updateLastLogin(userId);
    
    return {
      success: true,
      data: {
        accessToken,
        refreshToken,
        user: {
          id: userId,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      },
    };
  }
}
