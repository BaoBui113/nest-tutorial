import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UploadedFile,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import * as path from 'path';
import { MyLogger } from 'src/logger/my.logger';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { RegisterUserDto } from './dto/register-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { storage } from './oss';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
  private logger = new MyLogger();
  constructor(private readonly userService: UserService) {}

  @Post('upload/large-file')
  @UseInterceptors(
    FilesInterceptor('files', 20, {
      dest: 'uploads/',
    }),
  )
  uploadLargeFile(
    @UploadedFiles() files: Array<Express.Multer.File>,
    @Body() body,
  ) {
    this.logger.log(JSON.stringify(body), 'body');

    this.logger.log(JSON.stringify(files), 'Upload Large Files');
    if (!files || files.length === 0) {
      return { message: 'No files uploaded' };
    }
    return { message: 'Files uploaded successfully', files };
  }

  @Post('upload/avatar')
  @UseInterceptors(
    FileInterceptor('file', {
      dest: 'uploads/',
      storage: storage,
      limits: {
        fieldSize: 3 * 1024 * 1024,
      },
      fileFilter(req, file, cb) {
        const extName = path.extname(file.originalname);

        if (extName !== '.jpg' && extName !== '.jpeg' && extName !== '.png') {
          return cb(new BadRequestException('Only images are allowed'), false);
        }
        cb(null, true);
      },
    }),
  )
  uploadFile(@UploadedFile() file: Express.Multer.File) {
    console.log('Upload File', file);
    if (!file) {
      return { message: 'No file uploaded' };
    }
    return { message: 'File uploaded successfully', file };
  }

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Post('register')
  register(@Body() registerUserDto: RegisterUserDto) {
    this.logger.log(JSON.stringify(registerUserDto), 'Register User');
    return this.userService.register(registerUserDto);
  }

  @Post('login')
  login(@Body() loginUserDto: LoginUserDto) {
    this.logger.log(JSON.stringify(loginUserDto), 'Login User');
    return this.userService.login(loginUserDto);
  }

  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(+id, updateUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userService.remove(+id);
  }
}
