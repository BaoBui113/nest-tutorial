import { IsNotEmpty } from 'class-validator';

export class LoginUserDto {
  @IsNotEmpty()
  accountName: string;

  @IsNotEmpty()
  password: string;
}
