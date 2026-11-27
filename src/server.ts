import { createApp } from './app';
import { connectDatabase } from './config/database';
import { env } from './config/env';

const PORT = env.PORT;
export const app = createApp();

async function bootstrap() {
  if (env.IS_VERCEL) {
    return;
  }

  try {
    await connectDatabase();
  } catch (err: any) {
    console.warn('⚠️ Database connection deferred/unavailable:', err.message);
  }

  app.listen(PORT, () => {
    console.log(`🚀 Correge API Backend running on http://localhost:${PORT}`);
    console.log(`📡 QR Code endpoints available at http://localhost:${PORT}/api/v1/qr-codes`);
    console.log(`⚙️  Settings endpoints available at http://localhost:${PORT}/api/v1/settings`);
    console.log(`🎓 Students endpoints available at http://localhost:${PORT}/api/v1/students`);
    console.log(`📚 Questions Bank endpoints available at http://localhost:${PORT}/api/v1/questions`);
  });
}

if (!env.IS_VERCEL) {
  bootstrap();
}

export default app;
