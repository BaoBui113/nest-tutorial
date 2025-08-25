import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LoginAuthDto } from './dto/login-auth.dto';
import { RegisterAuthDto } from './dto/register-auth.dto';
import { Auth } from './entities/auth.entity';
import { Roles } from './entities/role.entity';

@Injectable()
export class AuthService {
  @InjectRepository(Auth)
  private authRepository: Repository<Auth>;

  @InjectRepository(Roles)
  private rolesRepository: Repository<Roles>;

  constructor(private jwtService: JwtService) {}
  async register(registerAuthDto: RegisterAuthDto) {
    const isCheckUser = await this.authRepository.findOne({
      where: { email: registerAuthDto.email },
    });
    if (isCheckUser) {
      throw new HttpException('User already exists', HttpStatus.BAD_REQUEST);
    }
    const auth = this.authRepository.create(registerAuthDto);
    return this.authRepository.save(auth);
  }

  async login(loginAuthDto: LoginAuthDto) {
    const auth = await this.authRepository.findOne({
      where: { email: loginAuthDto.email, password: loginAuthDto.password },
    });
    if (!auth) {
      throw new HttpException('Invalid credentials', HttpStatus.UNAUTHORIZED);
    }
    const payload = {
      sub: auth.id,
      username: auth.username,
      email: auth.email,
      iat: Math.floor(Date.now() / 1000),
    };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  async getPermissionByAuth(authId: number) {
    console.log('authId', authId);

    const auth = await this.authRepository.findOne({
      where: { id: authId },
      relations: {
        roles: {
          permissions: true,
        },
      },
    });
    return auth;
  }
}
