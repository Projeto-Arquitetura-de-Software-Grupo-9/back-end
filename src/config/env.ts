import dotenv from 'dotenv';

dotenv.config();

export const DEFAULT_ENV = Object.freeze({
  // Server Configuration
  PORT: '3001',
  NODE_ENV: 'development',
  API_PREFIX: '/api',

  // Database Connection (MySQL / TiDB Cloud Serverless via Prisma ORM)
  DB_HOST: 'gateway01.ap-northeast-1.prod.aws.tidbcloud.com',
  DB_PORT: '4000',
  DB_USER: '3SU7yETPYeXcU97.root',
  DB_PASSWORD: '7y3wuFiPiWVDANpU',
  DB_NAME: 'sgp_catolica',
  CA_PATH: './prisma/isrgrootx1.pem',
  DATABASE_URL:
    'mysql://3SU7yETPYeXcU97.root:7y3wuFiPiWVDANpU@gateway01.ap-northeast-1.prod.aws.tidbcloud.com:4000/sgp_catolica',

  // CORS Settings
  CORS_ORIGIN: 'http://localhost:3000',

  // Authentication (JWT)
  JWT_SECRET: 'super_secret_jwt_key_correge_development_2026',
  JWT_EXPIRES_IN: '7d',

  // File Upload Settings
  UPLOAD_DIR: './uploads',
  MAX_FILE_SIZE_MB: '15',
} as const);

type DefaultEnvKey = keyof typeof DEFAULT_ENV;

function readString(key: DefaultEnvKey): string {
  const value = process.env[key];
  return value !== undefined && value.trim() !== '' ? value : DEFAULT_ENV[key];
}

function readOptionalString(key: string): string | undefined {
  const value = process.env[key];
  return value !== undefined && value.trim() !== '' ? value : undefined;
}

function readNumber(key: DefaultEnvKey): number {
  const parsed = Number(readString(key));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : Number(DEFAULT_ENV[key]);
}

export const env = {
  get PORT(): number {
    return readNumber('PORT');
  },
  get NODE_ENV(): string {
    return readString('NODE_ENV');
  },
  get API_PREFIX(): string {
    return readString('API_PREFIX');
  },
  get DB_HOST(): string {
    return readString('DB_HOST');
  },
  get DB_PORT(): string {
    return readString('DB_PORT');
  },
  get DB_USER(): string {
    return readString('DB_USER');
  },
  get DB_PASSWORD(): string {
    return readString('DB_PASSWORD');
  },
  get DB_NAME(): string {
    return readString('DB_NAME');
  },
  get CA_PATH(): string {
    return readOptionalString('CA') || readString('CA_PATH');
  },
  get DATABASE_URL(): string {
    return readString('DATABASE_URL');
  },
  get CORS_ORIGIN(): string {
    return readString('CORS_ORIGIN');
  },
  get JWT_SECRET(): string {
    return readString('JWT_SECRET');
  },
  get JWT_EXPIRES_IN(): string {
    return readString('JWT_EXPIRES_IN');
  },
  get SMTP_HOST(): string | undefined {
    return readOptionalString('SMTP_HOST');
  },
  get SMTP_PORT(): number | undefined {
    const raw = readOptionalString('SMTP_PORT');
    if (!raw) return undefined;
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? parsed : undefined;
  },
  get SMTP_USER(): string | undefined {
    return readOptionalString('SMTP_USER');
  },
  get SMTP_PASS(): string | undefined {
    return readOptionalString('SMTP_PASS');
  },
  get UPLOAD_DIR(): string {
    return readString('UPLOAD_DIR');
  },
  get MAX_FILE_SIZE_MB(): number {
    return readNumber('MAX_FILE_SIZE_MB');
  },
  get IS_VERCEL(): boolean {
    return Boolean(readOptionalString('VERCEL'));
  },
};
