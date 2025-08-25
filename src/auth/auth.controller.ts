import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { Public } from 'src/const/auth/constants';
import { AuthGuard } from './auth.guard';
import { AuthService } from './auth.service';
import { LoginAuthDto } from './dto/login-auth.dto';
import { RegisterAuthDto } from './dto/register-auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('register')
  async register(@Body() registerAuthDto: RegisterAuthDto) {
    return this.authService.register(registerAuthDto);
  }

  @Public()
  @Post('login')
  async login(@Body() loginAuthDto: LoginAuthDto) {
    console.log('In vao day 113');

    return this.authService.login(loginAuthDto);
  }
  @UseGuards(AuthGuard)
  @Get('profile')
  getProfile(@Request() req: { user: LoginAuthDto }): LoginAuthDto {
    return req.user;
  }

  //   @Delete('delete')
  //   @UseGuards(AuthGuard, PermissionGuard)
  //   @SetMetadata('permissions', ['ADD_USER'])
  //   delete(
  //     @Request()
  //     req: {
  //       user: {
  //         sub: number;
  //       };
  //     },
  //   ) {
  //     return 'Delete oke';
  //   }
}
