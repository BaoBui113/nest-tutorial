import { LoggerService, LogLevel } from '@nestjs/common';
import * as chalk from 'chalk';
import * as dayjs from 'dayjs';
import { createLogger, format, Logger, transports } from 'winston';
export class MyLogger implements LoggerService {
  private logger: Logger;

  constructor() {
    this.logger = createLogger({
      level: 'debug',
      transports: [
        new transports.Console({
          format: format.combine(
            format.colorize(),
            format.printf(
              ({
                level,
                message,
                context,
                time,
              }: {
                level: string;
                message: string;
                context: string;
                time: string;
              }) => {
                const strApp = chalk.blue('[Nestjs]'); // ví dụ app màu tím
                const strContext = context ? chalk.yellow(`[${context}]`) : '';
                const strTime = time ? chalk.green(`[${time}]`) : '';

                return `${strTime} ${strApp} ${strContext} ${level}: ${message}`;
              },
            ),
          ),
        }),
        new transports.File({
          format: format.combine(format.timestamp(), format.json()),
          dirname: 'logs',
          filename: 'log',
        }),
      ],
    });
  }

  private getTime() {
    return dayjs().format('YYYY-MM-DD HH:mm:ss');
  }

  log(message: string, context?: string) {
    this.logger.info(message, { context, time: this.getTime() });
  }

  error(message: string, context?: string) {
    this.logger.error(message, { context, time: this.getTime() });
  }

  warn(message: string, context?: string) {
    this.logger.warn(message, { context, time: this.getTime() });
  }

  debug(message: string, context?: string) {
    this.logger.debug(message, { context, time: this.getTime() });
  }

  verbose(message: string, context?: string) {
    this.logger.verbose(message, { context, time: this.getTime() });
  }

  fatal(message: string, context?: string) {
    this.logger.error(message, { context, time: this.getTime() });
  }

  setLogLevels?(levels: LogLevel[]) {
    console.log(`Log levels set: ${levels.join(', ')}`);
  }
}
