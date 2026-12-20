import express, { Express } from 'express';
import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createRequestLoggerMiddleware } from '../../../src/presentation/middlewares/request-logger.middleware';
import { createLogCapture } from '../../support/log-capture';

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

const capture = createLogCapture();

function createApp(): Express {
  const app = express();

  app.use(createRequestLoggerMiddleware(capture.pinoLogger));
  app.get('/status/:code', (req, res) => {
    res.sendStatus(Number(req.params.code));
  });
  app.get('/api/health', (req, res) => {
    res.sendStatus(req.query.down ? 503 : 200);
  });

  return app;
}

describe('createRequestLoggerMiddleware', () => {
  const app = createApp();

  beforeEach(() => {
    capture.clear();
  });

  it.each([
    [200, 'info'],
    [302, 'info'],
    [404, 'warn'],
    [503, 'error'],
  ])('logs status %i once at %s level', async (statusCode, level) => {
    const response = await request(app).get(`/status/${statusCode}`);

    expect(capture.entries()).toHaveLength(1);
    expect(capture.entries()[0]).toMatchObject({
      level,
      reqId: response.headers['x-request-id'],
      req: { method: 'GET', url: `/status/${statusCode}` },
      res: { statusCode },
      responseTime: expect.any(Number),
    });
    expect(capture.entries()[0]).not.toHaveProperty('err');
  });

  it('generates a new request id and ignores the incoming one', async () => {
    const send = (): request.Test =>
      request(app).get('/status/200').set('X-Request-Id', 'client-supplied');
    const ids = [await send(), await send()].map((response) => response.headers['x-request-id']);

    expect(ids[0]).toMatch(UUID);
    expect(ids[1]).toMatch(UUID);
    expect(ids[0]).not.toBe(ids[1]);
    expect(capture.text()).not.toContain('client-supplied');
  });

  it('lowers only successful health checks to debug', async () => {
    await request(app).get('/api/health');
    await request(app).get('/api/health?down=1');

    expect(capture.entries().map((entry) => entry.level)).toEqual(['debug', 'error']);
  });

  it('keeps a health check that never got a response visible', async () => {
    const hangingApp = express();
    hangingApp.use(createRequestLoggerMiddleware(capture.pinoLogger));
    hangingApp.get('/api/health', () => undefined);

    await expect(request(hangingApp).get('/api/health').timeout(50)).rejects.toThrow();

    await vi.waitFor(() => expect(capture.entries()).toHaveLength(1));
    expect(capture.entries()[0]).toMatchObject({
      level: 'info',
      msg: 'request aborted',
      res: { statusCode: null },
    });
  });
});
