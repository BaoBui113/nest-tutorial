import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthService } from './auth/auth.service';

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(private authService: AuthService) {}
  @Inject(Reflector)
  private reflector: Reflector; //Read meta data

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // const request = context.switchToHttp().getRequest<{ user?: any }>();

    // const user = request.user as
    //   | { sub: number; username: string; email: string }
    //   | undefined;
    // console.log(user);
    // if (!user) {
    //   throw new UnauthorizedException('User not found');
    // }

    // const hasPermission = await this.authService.getPermissionByAuth(user.sub);
    // if (!hasPermission) {
    //   throw new UnauthorizedException('User does not have permission');
    // }
    // if (!hasPermission.permissions || hasPermission.permissions.length === 0) {
    //   throw new UnauthorizedException('User does not have any permissions');
    // }
    // console.log('User permissions:', hasPermission.permissions);
    // const requiredPermissions = this.reflector.get<string[]>(
    //   'permissions',
    //   context.getHandler(),
    // );
    // if (!requiredPermissions || requiredPermissions.length === 0) {
    //   throw new UnauthorizedException('No permissions required');
    // }
    // console.log('requiredPermissions:', requiredPermissions);

    // if (
    //   !hasPermission.permissions.some((p) =>
    //     requiredPermissions.includes(p.name),
    //   )
    // ) {
    //   throw new UnauthorizedException(
    //     'User does not have the required permissions',
    //   );
    // }
    return true;
  }
}
