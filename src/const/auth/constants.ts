import { SetMetadata } from '@nestjs/common';

export const jwtConstants = {
  secret:
    'DO NOT USE THIS VALUE. INSTEAD, CREATE A COMPLEX SECRET AND KEEP IT SAFE OUTSIDE OF THE SOURCE CODE.',
};

export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);

export const IS_REQUIRED_PERMISSIONS = 'requiredPermissions';
export const RequiredPermissions = (...permissions: string[]) =>
  SetMetadata(IS_REQUIRED_PERMISSIONS, permissions);
