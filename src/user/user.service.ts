import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { DbService } from 'src/db/db.service';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { RegisterUserDto } from './dto/register-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UserService {
  @Inject(DbService)
  private dbService: DbService;

  async register(registerUserDto: RegisterUserDto) {
    const users = (await this.dbService.read()) as User[];
    const existingUser = users.find(
      (user) => user.accountName === registerUserDto.accountName,
    );
    if (existingUser) {
      throw new BadRequestException('User already exists');
    }
    const user = new User();
    user.accountName = registerUserDto.accountName;
    user.password = registerUserDto.password;
    users.push(user);
    await this.dbService.write(users);
    return user;
  }

  async login(loginUserDto: LoginUserDto) {
    const users = (await this.dbService.read()) as User[];
    const user = users.find(
      (user) =>
        user.accountName === loginUserDto.accountName &&
        user.password === loginUserDto.password,
    );
    if (!user) {
      throw new BadRequestException('Invalid credentials');
    }
    return user;
  }

  create(createUserDto: CreateUserDto) {
    return 'This action adds a new user';
  }

  findAll() {
    return `This action returns all user`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
