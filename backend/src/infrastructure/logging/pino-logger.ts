import pino, { DestinationStream, LevelWithSilent, Logger as PinoLogger } from 'pino';
import { Logger } from '../../application/ports/logger.interface';
import { serializeError, serializeMeta } from './error-serializer';

export function createPinoLogger(
  level: LevelWithSilent,
  destination: DestinationStream,
): PinoLogger {
  return pino(
    {
      level,
      timestamp: pino.stdTimeFunctions.isoTime,
      formatters: { level: (label) => ({ level: label }) },
      serializers: { err: serializeError, meta: serializeMeta },
    },
    destination,
  );
}

function toLogFields(meta: unknown): Record<string, unknown> {
  if (meta === undefined) {
    return {};
  }

  return meta instanceof Error ? { err: meta } : { meta };
}

export function createLogger(pinoLogger: PinoLogger): Logger {
  return {
    info: (message, meta) => pinoLogger.info(toLogFields(meta), message),
    warn: (message, meta) => pinoLogger.warn(toLogFields(meta), message),
    error: (message, meta) => pinoLogger.error(toLogFields(meta), message),
  };
}
