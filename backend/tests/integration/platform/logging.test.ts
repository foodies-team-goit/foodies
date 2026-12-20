import request from 'supertest';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { createLogCapture } from '../../support/log-capture';
import {
  bearer,
  buildTestApp,
  disconnectDatabase,
  postRecipe,
  recipeFields,
  registerUser,
  seedRefs,
  TEST_PASSWORD,
} from '../support/test-app';

const capture = createLogCapture();
const { app, storage } = buildTestApp(capture.pinoLogger);

beforeEach(() => {
  capture.clear();
});

afterAll(async () => {
  await disconnectDatabase();
});

describe('unhandled errors', () => {
  it('logs the stack once, under the request id the client received', async () => {
    const [refs, user] = await Promise.all([seedRefs(app), registerUser(app, 'logging')]);
    capture.clear();
    storage.failUploads = true;

    const response = await postRecipe(app, user.token, recipeFields(refs)).expect(500);

    const reqId = response.headers['x-request-id'];
    expect(capture.entries()).toEqual([
      expect.objectContaining({
        level: 'error',
        reqId,
        msg: 'Unhandled application error',
        err: {
          type: 'Error',
          message: 'Fake upload failure',
          stack: expect.stringContaining('fake-storage.service.ts'),
        },
      }),
      expect.objectContaining({ level: 'error', reqId, res: { statusCode: 500 } }),
    ]);
    expect(capture.text().match(/Fake upload failure\\n/g)).toHaveLength(1);
  });
});

describe('secrets', () => {
  it('keeps credentials, cookies and tokens out of the logs', async () => {
    const { token } = await registerUser(app, 'logging-secrets');

    await request(app)
      .get('/api/users/current?token=query-secret')
      .set('Authorization', bearer(token))
      .set('Cookie', 'session=cookie-secret')
      .expect(200);

    expect(capture.entries()).toHaveLength(2);
    expect(capture.text()).not.toMatch(/authorization|cookie|query-secret/i);
    expect(capture.text()).not.toContain(TEST_PASSWORD);
    expect(capture.text()).not.toContain(token);
  });

  it.each(['hunt2', 'hunt$$2', "pa$'hunt2", '\n    at hunt2hunt2'])(
    'does not quote malformed json: %s',
    async (password) => {
      await request(app)
        .post('/api/auth/login')
        .set('Content-Type', 'application/json')
        .send(`{"password": ${password}}`)
        .expect(500);

      expect(capture.entries()[0].err).toMatchObject({
        type: 'SyntaxError',
        message: 'Malformed request body',
        stack: expect.stringMatching(/^SyntaxError: Malformed request body\n {4}at /),
      });
      expect(capture.text()).not.toMatch(/assword|hunt|not valid JSON/);
    },
  );
});

describe('X-Request-Id', () => {
  it('is readable by browser clients on the allowed origin', async () => {
    const response = await request(app)
      .get('/api/health')
      .set('Origin', 'http://localhost:5173')
      .expect(200);

    expect(response.headers['access-control-expose-headers']).toBe('X-Request-Id');
  });
});
