import { PrismaClient } from '@prisma/client';
import { logger } from '../logging/logger';

const ENGINE_TARGET_SEPARATOR = '::';

export const prismaClient = new PrismaClient({
  log: [
    { emit: 'event', level: 'warn' },
    { emit: 'event', level: 'error' },
  ],
});

prismaClient.$on('warn', ({ message, target }) => logger.warn(message, { target }));

// Failed queries are also thrown and logged by the caller. Only engine events, whose target is a Rust module path, have no other trace.
prismaClient.$on('error', ({ message, target }) => {
  if (target.includes(ENGINE_TARGET_SEPARATOR)) {
    logger.error(message, { target });
  }
});
