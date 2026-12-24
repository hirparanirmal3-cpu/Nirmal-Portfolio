import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? (JSON.parse(raw) as Record<string, unknown>) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res: ServerResponse, status: number, data: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(data));
}

function localPortfolioEditorPlugin(): Plugin {
  return {
    name: 'local-portfolio-editor',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url === '/__local-editor/save-data' && req.method === 'POST') {
          try {
            const body = await readJsonBody(req);
            const content = body.content;
            if (typeof content !== 'string' || !content.trim()) {
              sendJson(res, 400, { error: 'Invalid content' });
              return;
            }
            const targetPath = path.resolve(
              process.cwd(),
              'src',
              'data',
              'portfolioData.ts'
            );
            fs.writeFileSync(targetPath, content, 'utf8');
            sendJson(res, 200, { ok: true });
          } catch (err) {
            sendJson(res, 500, {
              error: err instanceof Error ? err.message : 'Failed to save data',
            });
          }
          return;
        }

        if (req.url === '/__local-editor/upload' && req.method === 'POST') {
          try {
            const body = await readJsonBody(req);
            const folder = body.folder;
            const rawFilename = body.filename;
            const base64 = body.base64;

            if (
              (folder !== 'projects' && folder !== 'videos' && folder !== 'resume') ||
              typeof rawFilename !== 'string' ||
              typeof base64 !== 'string'
            ) {
              sendJson(res, 400, { error: 'Invalid upload payload' });
              return;
            }

            const safeName = path
              .basename(rawFilename)
              .replace(/[^a-zA-Z0-9._-]/g, '-');
            if (!safeName) {
              sendJson(res, 400, { error: 'Invalid filename' });
              return;
            }

            const targetDir =
              folder === 'resume'
                ? path.resolve(process.cwd(), 'public', 'resume')
                : path.resolve(process.cwd(), 'public', 'assets', folder);

            fs.mkdirSync(targetDir, { recursive: true });
            const buffer = Buffer.from(base64, 'base64');
            fs.writeFileSync(path.join(targetDir, safeName), buffer);

            const publicUrl =
              folder === 'resume'
                ? `/resume/${safeName}`
                : `/assets/${folder}/${safeName}`;

            sendJson(res, 200, { ok: true, url: publicUrl });
          } catch (err) {
            sendJson(res, 500, {
              error: err instanceof Error ? err.message : 'Upload failed',
            });
          }
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localPortfolioEditorPlugin()],
});
