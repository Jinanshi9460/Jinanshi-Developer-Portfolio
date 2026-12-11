import type { Connect } from 'vite';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { renderPortfolioEmailHtml } from './src/templates/portfolioEmailHtml';

function readJsonBody(req: Connect.IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;

    req.on('data', (chunk: Buffer) => {
      total += chunk.length;
      if (total > 16384) {
        reject(new Error('Request body too large'));
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? (JSON.parse(raw) as Record<string, unknown>) : {});
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

function createContactApiMiddleware(mode: string): Connect.NextHandleFunction {
  return async (req, res, next) => {
    if (req.url !== '/api/contact') return next();

    res.setHeader('Content-Type', 'application/json');
    if (req.method !== 'POST') {
      res.statusCode = 405;
      res.end(JSON.stringify({ error: 'Method not allowed' }));
      return;
    }

    const env = loadEnv(mode, process.cwd(), '');
    const resendKey = env.RESEND_API_KEY?.trim();
    const toEmail = env.CONTACT_TO_EMAIL?.trim() || 'jainjinanshi18@gmail.com';

    if (!resendKey) {
      res.statusCode = 503;
      res.end(JSON.stringify({ configured: false, error: 'RESEND_API_KEY is not configured' }));
      return;
    }

    try {
      const body = await readJsonBody(req);
      const name = String(body.name ?? '').trim();
      const email = String(body.email ?? '').trim();
      const topic = String(body.topic ?? 'General').trim();
      const subject = String(body.subject ?? `Portfolio Inquiry from ${name}`).trim();
      const message = String(body.message ?? '').trim();

      if (name.length < 2 || !email.includes('@') || message.length < 10) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: 'Invalid contact payload' }));
        return;
      }

      const html = renderPortfolioEmailHtml({ name, email, topic, subject, message });
      const upstream = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Jinanshi Portfolio <onboarding@resend.dev>',
          to: [toEmail],
          reply_to: email,
          subject,
          html,
        }),
      });

      const data = (await upstream.json().catch(() => ({}))) as {
        id?: string;
        message?: string;
      };

      if (!upstream.ok) {
        res.statusCode = upstream.status;
        res.end(JSON.stringify({ error: data.message || 'Resend rejected the request' }));
        return;
      }

      res.statusCode = 200;
      res.end(JSON.stringify({ success: true, id: data.id }));
    } catch (err) {
      res.statusCode = 500;
      res.end(
        JSON.stringify({
          error: err instanceof Error ? err.message : 'Failed to send contact email',
        })
      );
    }
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'portfolio-contact-api',
      configureServer(server) {
        server.middlewares.use(createContactApiMiddleware(mode));
      },
      configurePreviewServer(server) {
        server.middlewares.use(createContactApiMiddleware(mode));
      },
    },
  ],
  server: {
    allowedHosts: [
      '127.0.0.1',
      'localhost',
      '.ngrok-free.dev',
      '.ngrok-free.app',
    ],
  },
}));
