import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthService } from './auth/auth.service';
import { IS_PUBLIC_KEY, IS_REQUIRED_PERMISSIONS } from './const/auth/constants';

@Injectable()
export class PermissionRabcGuard implements CanActivate {
  constructor(private authService: AuthService) {}
  @Inject(Reflector)
  private reflector: Reflector;

  async canActivate(context: ExecutionContext): Promise<boolean> {
    console.log('permission RBAC');
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) {
      // 💡 See this condition
      return true;
    }

    const request = context.switchToHttp().getRequest<{ user?: any }>();

    const user = request.user as
      | { sub: number; username: string; email: string }
      | undefined;
    console.log(user);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    //   Get all permission of user
    const userPermissions = await this.authService.getPermissionByAuth(
      user.sub,
    );

    console.log('userPermissions', userPermissions?.roles[0]?.permissions);
    if (userPermissions?.roles[0]?.permissions.length === 0) {
      throw new UnauthorizedException('You do not have permission');
    }
    //   Require permission

    const requiredPermissions = this.reflector.get<string[]>(
      IS_REQUIRED_PERMISSIONS,
      context.getHandler(),
    );
    console.log('requiredPermissions', requiredPermissions);
    if (requiredPermissions && userPermissions) {
      const hasPermission = userPermissions.roles[0].permissions.some((p) =>
        requiredPermissions.includes(p.name),
      );
      if (!hasPermission) {
        throw new UnauthorizedException('You do not have permission');
      }
    }
    return true;
  }
}
