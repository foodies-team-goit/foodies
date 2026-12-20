import { ENV } from '../../config/env';
import { createLogDestination } from './log-destination';
import { createLogger, createPinoLogger } from './pino-logger';

export const rootPinoLogger = createPinoLogger(
  ENV.LOG_LEVEL,
  createLogDestination(ENV.NODE_ENV === 'development'),
);

export const logger = createLogger(rootPinoLogger);
