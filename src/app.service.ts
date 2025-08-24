import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    console.log('Xin chao Viet nam');

    return 'Hello World!';
  }
}
