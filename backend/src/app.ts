import cors from 'cors';
import express, { Application } from 'express';
import helmet from 'helmet';
import { Logger as PinoLogger } from 'pino';
import swaggerUi from 'swagger-ui-express';
import { AppContainer, createContainer } from './config/container';
import { ENV } from './config/env';
import { swaggerSpec } from './config/swagger';
import { rootPinoLogger } from './infrastructure/logging/logger';
import { REQUEST_ID_HEADER } from './presentation/constants/request-logging.constants';
import { errorHandlerMiddleware } from './presentation/middlewares/error-handler.middleware';
import { notFoundMiddleware } from './presentation/middlewares/not-found.middleware';
import { createRequestLoggerMiddleware } from './presentation/middlewares/request-logger.middleware';
import { createApiRouter } from './presentation/routes';

export function createApp(
  container: AppContainer = createContainer(),
  pinoLogger: PinoLogger = rootPinoLogger,
): Application {
  const app = express();

  const allowedOrigins = ENV.CORS_ORIGIN.split(',').map((origin) => origin.trim());

  app.use(createRequestLoggerMiddleware(pinoLogger));
  app.use(helmet());
  app.use(
    cors({
      origin: allowedOrigins,
      credentials: true,
      exposedHeaders: [REQUEST_ID_HEADER],
    }),
  );
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true }));

  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  app.get('/api/docs.json', (_req, res) => {
    res.json(swaggerSpec);
  });

  app.use('/api', createApiRouter(container));

  app.use(notFoundMiddleware);
  app.use(errorHandlerMiddleware);

  return app;
}
