import winston from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const logDir = path.join(__dirname, '../logs');

const { combine, timestamp, errors, json, colorize, printf } = winston.format;

const consoleFormat = printf(({ level, message, timestamp, stack, ...meta }) => {
  let log = `${timestamp} [${level}]: ${stack || message}`;
  if (Object.keys(meta).length) {
    log += ` ${JSON.stringify(meta)}`;
  }
  return log;
});

const fileTransportOptions = {
  datePattern: 'YYYY-MM-DD',
  zippedArchive: true,
  maxSize: '20m',
  maxFiles: '14d',
};

const logger = winston.createLogger({
  level: process.env.NODE_ENV === 'production' ? 'warn' : 'debug',
  format: combine(
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    errors({ stack: true }),
    json()
  ),
  defaultMeta: { service: 'advanced-task-platform' },
  transports: [
    new DailyRotateFile({
      ...fileTransportOptions,
      filename: path.join(logDir, 'error-%DATE%.log'),
      level: 'error',
    }),
    new DailyRotateFile({
      ...fileTransportOptions,
      filename: path.join(logDir, 'combined-%DATE%.log'),
    }),
    new DailyRotateFile({
      ...fileTransportOptions,
      filename: path.join(logDir, 'queue-%DATE%.log'),
      level: 'info',
    }),
  ],
  exceptionHandlers: [
    new DailyRotateFile({
      ...fileTransportOptions,
      filename: path.join(logDir, 'exceptions-%DATE%.log'),
    }),
  ],
  rejectionHandlers: [
    new DailyRotateFile({
      ...fileTransportOptions,
      filename: path.join(logDir, 'rejections-%DATE%.log'),
    }),
  ],
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(
    new winston.transports.Console({
      format: combine(
        colorize({ all: true }),
        timestamp({ format: 'HH:mm:ss' }),
        consoleFormat
      ),
    })
  );
}

export default logger;
