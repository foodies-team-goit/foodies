import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('dotenv', () => ({ default: { config: vi.fn() } }));

async function loadLogLevel(nodeEnv: string, logLevel?: string): Promise<string> {
  vi.stubEnv('NODE_ENV', nodeEnv);
  vi.stubEnv('LOG_LEVEL', logLevel);
  const { ENV } = await import('../../../src/config/env');

  return ENV.LOG_LEVEL;
}

describe('LOG_LEVEL', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv('DATABASE_URL', 'postgresql://localhost/foodies_test');
    vi.stubEnv('JWT_SECRET', 'unit-test-secret-value');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it.each([
    ['development', 'debug'],
    ['test', 'silent'],
    ['production', 'info'],
  ])('defaults by environment: %s uses %s', async (nodeEnv, expected) => {
    await expect(loadLogLevel(nodeEnv)).resolves.toBe(expected);
  });

  it('overrides the default', async () => {
    await expect(loadLogLevel('production', 'warn')).resolves.toBe('warn');
  });

  it('rejects an unknown level', async () => {
    await expect(loadLogLevel('production', 'verbose')).rejects.toThrow(
      /Invalid environment configuration: LOG_LEVEL/,
    );
  });
});
