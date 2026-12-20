import { describe, expect, it } from 'vitest';
import { toLoggableUrl } from '../../../src/presentation/utils/to-loggable-url';

describe('toLoggableUrl', () => {
  it.each([
    ['/api/recipes', '/api/recipes'],
    ['/api/recipes?page=2&token=secret&category=abc', '/api/recipes?page=2&category=abc'],
    ['/api/recipes?token=secret', '/api/recipes'],
    ['/api/recipes?page=2#access_token=secret', '/api/recipes?page=2'],
    ['http://user:secret@host/api/recipes', '/api/recipes'],
  ])('logs %s as %s', (url, expected) => {
    expect(toLoggableUrl(url)).toBe(expected);
  });
});
