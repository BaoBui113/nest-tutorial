import { Inject, Injectable } from '@nestjs/common';
import { access, readFile, writeFile } from 'fs/promises';
import { DbModuleOptions } from './db.module';

@Injectable()
export class DbService {
  @Inject('OPTIONS')
  private options: DbModuleOptions;

  async read() {
    try {
      const filePath = this.options.path;
      await access(filePath);
      const data = await readFile(filePath, { encoding: 'utf-8' });
      return JSON.parse(data) as Record<string, any>;
    } catch (error) {
      console.log('Error reading database file:', error);
      return [];
    }
  }

  async write(obj: Record<string, any>) {
    await writeFile(this.options.path, JSON.stringify(obj || []), {
      encoding: 'utf-8',
    });
  }
}
