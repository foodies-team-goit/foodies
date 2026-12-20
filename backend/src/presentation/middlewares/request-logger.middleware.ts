import { randomUUID } from 'node:crypto';
import { Request, RequestHandler, Response } from 'express';
import { LevelWithSilent, Logger as PinoLogger } from 'pino';
import { pinoHttp } from 'pino-http';
import { HEALTH_CHECK_PATH, REQUEST_ID_HEADER } from '../constants/request-logging.constants';
import { toLoggableUrl } from '../utils/to-loggable-url';

function assignRequestId(_req: Request, res: Response): string {
  const requestId = randomUUID();
  res.setHeader(REQUEST_ID_HEADER, requestId);

  return requestId;
}

function resolveLogLevel(req: Request, res: Response, error?: Error): LevelWithSilent {
  if (error || res.statusCode >= 500) {
    return 'error';
  }

  if (res.statusCode >= 400) {
    return 'warn';
  }

  const isHealthyCheck = req.originalUrl === HEALTH_CHECK_PATH && res.headersSent;

  return isHealthyCheck ? 'debug' : 'info';
}

export function createRequestLoggerMiddleware(logger: PinoLogger): RequestHandler {
  return pinoHttp<Request, Response>({
    logger,
    quietReqLogger: true,
    // Wrapping would replace the parent logger's err serializer with the default one, which dumps every error property.
    wrapSerializers: false,
    serializers: {
      req: (req: Request) => ({ method: req.method, url: toLoggableUrl(req.url) }),
      res: (res: Response) => ({ statusCode: res.headersSent ? res.statusCode : null }),
    },
    genReqId: assignRequestId,
    customLogLevel: resolveLogLevel,
    // For every 5xx pino-http invents an error whose stack points at itself; the real one is logged by the error handler.
    customErrorObject: (_req, res, _error, fields) =>
      res.statusCode >= 500 ? { res: fields.res, responseTime: fields.responseTime } : fields,
  });
}
