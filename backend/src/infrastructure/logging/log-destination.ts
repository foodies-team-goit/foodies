import pino, { DestinationStream } from 'pino';

// Both destinations write synchronously so that the last lines survive process.exit().
export function createLogDestination(isPretty: boolean): DestinationStream {
  if (!isPretty) {
    return pino.destination({ dest: 1, sync: true });
  }

  // eslint-disable-next-line @typescript-eslint/no-require-imports -- dev dependency, absent in production
  const { build } = require('pino-pretty') as typeof import('pino-pretty');

  return build({
    sync: true,
    singleLine: true,
    translateTime: 'SYS:HH:MM:ss.l',
    ignore: 'pid,hostname',
  });
}
