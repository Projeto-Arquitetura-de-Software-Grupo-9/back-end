import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_ENV, env } from '../../src/config/env';
import { getJwtSecret } from '../../src/middlewares/authMiddleware';

const MANAGED_KEYS = [
  'PORT',
  'NODE_ENV',
  'API_PREFIX',
  'DB_HOST',
  'DB_PORT',
  'DB_USER',
  'DB_PASSWORD',
  'DB_NAME',
  'CA',
  'CA_PATH',
  'DATABASE_URL',
  'CORS_ORIGIN',
  'JWT_SECRET',
  'JWT_EXPIRES_IN',
  'SMTP_HOST',
  'SMTP_PORT',
  'SMTP_USER',
  'SMTP_PASS',
  'UPLOAD_DIR',
  'MAX_FILE_SIZE_MB',
  'VERCEL',
] as const;

describe('Centralized env configuration (src/config/env.ts)', () => {
  const snapshot: Record<string, string | undefined> = {};

  beforeEach(() => {
    for (const key of MANAGED_KEYS) {
      snapshot[key] = process.env[key];
      delete process.env[key];
    }
  });

  afterEach(() => {
    for (const key of MANAGED_KEYS) {
      if (snapshot[key] === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = snapshot[key];
      }
    }
  });

  it('should fall back to DEFAULT_ENV values when process.env variables are unset', () => {
    assert.equal(env.PORT, Number(DEFAULT_ENV.PORT));
    assert.equal(env.NODE_ENV, DEFAULT_ENV.NODE_ENV);
    assert.equal(env.API_PREFIX, DEFAULT_ENV.API_PREFIX);
    assert.equal(env.DB_HOST, DEFAULT_ENV.DB_HOST);
    assert.equal(env.DB_PORT, DEFAULT_ENV.DB_PORT);
    assert.equal(env.DB_USER, DEFAULT_ENV.DB_USER);
    assert.equal(env.DB_PASSWORD, DEFAULT_ENV.DB_PASSWORD);
    assert.equal(env.DB_NAME, DEFAULT_ENV.DB_NAME);
    assert.equal(env.CA_PATH, DEFAULT_ENV.CA_PATH);
    assert.equal(env.DATABASE_URL, DEFAULT_ENV.DATABASE_URL);
    assert.equal(env.CORS_ORIGIN, DEFAULT_ENV.CORS_ORIGIN);
    assert.equal(env.JWT_SECRET, DEFAULT_ENV.JWT_SECRET);
    assert.equal(env.JWT_EXPIRES_IN, DEFAULT_ENV.JWT_EXPIRES_IN);
    assert.equal(env.UPLOAD_DIR, DEFAULT_ENV.UPLOAD_DIR);
    assert.equal(env.MAX_FILE_SIZE_MB, Number(DEFAULT_ENV.MAX_FILE_SIZE_MB));
    assert.equal(getJwtSecret(), DEFAULT_ENV.JWT_SECRET);
  });

  it('should fall back to DEFAULT_ENV when process.env values are empty whitespace', () => {
    process.env.DB_HOST = '   ';
    process.env.JWT_SECRET = '';
    process.env.PORT = '  ';

    assert.equal(env.DB_HOST, DEFAULT_ENV.DB_HOST);
    assert.equal(env.JWT_SECRET, DEFAULT_ENV.JWT_SECRET);
    assert.equal(env.PORT, Number(DEFAULT_ENV.PORT));
  });

  it('should allow process.env overrides to take precedence over DEFAULT_ENV', () => {
    process.env.PORT = '4500';
    process.env.NODE_ENV = 'production';
    process.env.DB_HOST = 'custom.db.local';
    process.env.JWT_SECRET = 'override-secret';
    process.env.CA = './custom/ca.pem';

    assert.equal(env.PORT, 4500);
    assert.equal(env.NODE_ENV, 'production');
    assert.equal(env.DB_HOST, 'custom.db.local');
    assert.equal(env.JWT_SECRET, 'override-secret');
    assert.equal(getJwtSecret(), 'override-secret');
    assert.equal(env.CA_PATH, './custom/ca.pem');
  });

  it('should fall back safely when numeric env vars are invalid', () => {
    process.env.PORT = 'not-a-number';
    process.env.MAX_FILE_SIZE_MB = '-5';

    assert.equal(env.PORT, Number(DEFAULT_ENV.PORT));
    assert.equal(env.MAX_FILE_SIZE_MB, Number(DEFAULT_ENV.MAX_FILE_SIZE_MB));
  });

  it('should keep optional SMTP and Vercel flags unset by default and read them when provided', () => {
    assert.equal(env.SMTP_HOST, undefined);
    assert.equal(env.SMTP_PORT, undefined);
    assert.equal(env.SMTP_USER, undefined);
    assert.equal(env.SMTP_PASS, undefined);
    assert.equal(env.IS_VERCEL, false);

    process.env.SMTP_HOST = 'smtp.catolicasc.org.br';
    process.env.SMTP_PORT = '587';
    process.env.SMTP_USER = 'noreply@catolicasc.org.br';
    process.env.SMTP_PASS = 'secret';
    process.env.VERCEL = '1';

    assert.equal(env.SMTP_HOST, 'smtp.catolicasc.org.br');
    assert.equal(env.SMTP_PORT, 587);
    assert.equal(env.SMTP_USER, 'noreply@catolicasc.org.br');
    assert.equal(env.SMTP_PASS, 'secret');
    assert.equal(env.IS_VERCEL, true);
  });
});
