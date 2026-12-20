import { stdSerializers } from 'pino';

const MALFORMED_BODY_MESSAGE = 'Malformed request body';
const TRAILING_STACK_FRAMES = /(?:\n {4}at .*(?::\d+:\d+\)?|\(<anonymous>\)))*$/;

export function serializeError(error: unknown): unknown {
  if (!(error instanceof Error)) {
    return error;
  }

  const { type, message, stack } = stdSerializers.err(error);
  const details = {
    ...('code' in error ? { code: error.code } : {}),
    ...(error instanceof AggregateError
      ? { aggregateErrors: error.errors.map(serializeError) }
      : {}),
  };

  // body-parser attaches the raw body to its errors, and both message and stack quote a piece of it, not always identically.
  if ('body' in error) {
    const frames = TRAILING_STACK_FRAMES.exec(stack)?.[0] ?? '';

    return {
      type,
      message: MALFORMED_BODY_MESSAGE,
      stack: `${type}: ${MALFORMED_BODY_MESSAGE}${frames}`,
      ...details,
    };
  }

  return { type, message, stack, ...details };
}

export function serializeMeta(meta: unknown): unknown {
  if (typeof meta !== 'object' || meta === null) {
    return meta;
  }

  const nestedErrors = Object.entries(meta).filter(([, value]) => value instanceof Error);

  if (nestedErrors.length === 0) {
    return meta;
  }

  return {
    ...meta,
    ...Object.fromEntries(nestedErrors.map(([key, value]) => [key, serializeError(value)])),
  };
}
