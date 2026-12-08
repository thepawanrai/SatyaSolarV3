import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { serverEnv } from './server/config/env.ts';
import { connectDatabase } from './server/config/db.ts';
import { seedInitialContent } from './server/services/seedDefaults.ts';
import { createApp, mountProductionStatic } from './server/app.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function bootstrap() {
  const dbConnected = await connectDatabase();
  if (dbConnected) {
    await seedInitialContent();
  }

  const app = createApp();
  const distIndexHtml = path.resolve(__dirname, 'dist', 'index.html');
  const isCompiledServerEntry = path.basename(__filename) === 'server.js';
  const shouldServeProductionBuild =
    serverEnv.isProduction || (isCompiledServerEntry && fs.existsSync(distIndexHtml));

  if (shouldServeProductionBuild) {
    mountProductionStatic(app, __dirname);
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(serverEnv.port, serverEnv.host, () => {
    console.log(
      `SATYA SOLARS server listening on http://${serverEnv.host}:${serverEnv.port} (${serverEnv.nodeEnv})`,
    );
  });
}

bootstrap().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
