import { Logger as PinoLogger } from 'pino';
import { createPinoLogger } from '../../src/infrastructure/logging/pino-logger';

export interface LogEntry {
  level: string;
  msg: string;
  reqId?: string;
  req?: { method: string; url: string };
  res?: { statusCode: number | null };
  responseTime?: number;
  err?: unknown;
  meta?: unknown;
}

export interface LogCapture {
  pinoLogger: PinoLogger;
  entries(): LogEntry[];
  text(): string;
  clear(): void;
}

export function createLogCapture(): LogCapture {
  let lines: string[] = [];

  return {
    pinoLogger: createPinoLogger('debug', { write: (line) => void lines.push(line) }),
    entries: () => lines.map((line) => JSON.parse(line)),
    text: () => lines.join(''),
    clear: () => {
      lines = [];
    },
  };
}
