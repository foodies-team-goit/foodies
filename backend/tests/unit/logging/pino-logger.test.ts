import { describe, expect, it } from 'vitest';
import { createLogger } from '../../../src/infrastructure/logging/pino-logger';
import { createLogCapture, LogEntry } from '../../support/log-capture';

function logError(meta?: unknown): LogEntry {
  const capture = createLogCapture();
  createLogger(capture.pinoLogger).error('Operation failed', meta);

  return capture.entries()[0];
}

describe('createLogger', () => {
  it('keeps type, message, stack and code of an error and drops its other properties', () => {
    const error = Object.assign(new TypeError('Bad input'), {
      code: 'E_INPUT',
      headers: { authorization: 'Bearer secret' },
    });

    expect(logError(error)).toMatchObject({ level: 'error', msg: 'Operation failed' });
    expect(logError(error).err).toEqual({
      type: 'TypeError',
      message: 'Bad input',
      stack: expect.stringContaining('pino-logger.test.ts'),
      code: 'E_INPUT',
    });
  });

  it('keeps the causes and the members of an aggregate error', () => {
    const error = new AggregateError([new Error('Refused')], 'Connect failed', {
      cause: new Error('Network down'),
    });

    expect(logError(error).err).toMatchObject({
      message: 'Connect failed: Network down',
      stack: expect.stringContaining('caused by: Error: Network down'),
      aggregateErrors: [{ type: 'Error', message: 'Refused' }],
    });
  });

  it('keeps an error nested in a plain object', () => {
    expect(logError({ publicId: 'recipes/abc', error: new Error('Timeout') }).meta).toEqual({
      publicId: 'recipes/abc',
      error: { type: 'Error', message: 'Timeout', stack: expect.stringContaining('Timeout') },
    });
  });

  it.each([
    ['a string', 'Empty upload result'],
    ['null', null],
    ['a plain object', { message: 'Invalid signature', http_code: 401, level: 'custom' }],
  ])('keeps %s without touching the log fields', (_label, meta) => {
    expect(logError(meta)).toMatchObject({ level: 'error', msg: 'Operation failed', meta });
  });

  it('omits meta when none is given', () => {
    const entry = logError();

    expect(entry).not.toHaveProperty('meta');
    expect(entry).not.toHaveProperty('err');
  });
});
