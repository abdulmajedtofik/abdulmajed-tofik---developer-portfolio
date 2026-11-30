import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const RECIPIENT_EMAIL =
  (process.env.CONTACT_TO_EMAIL || 'abdulmajedtofik@gmail.com').trim();
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) || []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    rateBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return false;
}

function stripLineBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function getValidatedFormspreeUrl(rawUrl: string | undefined): string | null {
  if (!rawUrl || !rawUrl.trim()) {
    return null;
  }
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:') {
      return null;
    }
    const host = parsed.hostname.toLowerCase();
    if (host !== 'formspree.io' && !host.endsWith('.formspree.io')) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function isPlaceholderValue(value: string): boolean {
  const normalized = value.trim();
  return (
    !normalized ||
    /^(my_|your_|replace_|example|placeholder|changeme)/i.test(normalized)
  );
}

function getConfiguredProvider(): 'resend' | 'formspree' | null {
  const resendKey = (process.env.RESEND_API_KEY || '').trim();
  if (resendKey && !isPlaceholderValue(resendKey)) {
    return 'resend';
  }
  if (getValidatedFormspreeUrl(process.env.FORMSPREE_ENDPOINT)) {
    return 'formspree';
  }
  return null;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '16kb' }));
  app.use(
    (
      err: unknown,
      req: express.Request,
      res: express.Response,
      next: express.NextFunction
    ) => {
      if (
        err instanceof SyntaxError &&
        req.path.startsWith('/api/')
      ) {
        res.status(400).json({
          ok: false,
          delivered: false,
          code: 'INVALID_JSON',
          error: 'Invalid JSON request payload.',
        });
        return;
      }
      next(err);
    }
  );

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.get('/api/contact/status', (_req, res) => {
    const provider = getConfiguredProvider();
    res.json({
      configured: Boolean(provider),
      provider,
    });
  });

  app.post('/api/contact', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        delivered: false,
        error: 'Too many contact requests. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({
        ok: false,
        delivered: false,
        error: 'Invalid request payload.',
      });
      return;
    }

    const rawName = typeof body.fullName === 'string' ? body.fullName : '';
    const rawEmail = typeof body.email === 'string' ? body.email : '';
    const rawSubject = typeof body.subject === 'string' ? body.subject : '';
    const rawMessage = typeof body.message === 'string' ? body.message : '';

    const fullName = stripLineBreaks(rawName);
    const email = stripLineBreaks(rawEmail);
    const subject = stripLineBreaks(rawSubject);
    const message = rawMessage.trim();

    if (fullName.length < 2 || fullName.length > 120) {
      res.status(400).json({
        ok: false,
        delivered: false,
        error: 'Full name must be between 2 and 120 characters.',
      });
      return;
    }

    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      res.status(400).json({
        ok: false,
        delivered: false,
        error: 'Please provide a valid email address.',
      });
      return;
    }

    if (subject.length < 3 || subject.length > 200) {
      res.status(400).json({
        ok: false,
        delivered: false,
        error: 'Subject must be between 3 and 200 characters.',
      });
      return;
    }

    if (message.length < 15 || message.length > 4000) {
      res.status(400).json({
        ok: false,
        delivered: false,
        error: 'Message must be between 15 and 4000 characters.',
      });
      return;
    }

    const provider = getConfiguredProvider();
    if (!provider) {
      res.status(503).json({
        ok: false,
        delivered: false,
        configured: false,
        error:
          'Automated email delivery is not configured on the server yet. Please set RESEND_API_KEY or FORMSPREE_ENDPOINT, or use the direct email link.',
      });
      return;
    }

    try {
      if (provider === 'resend') {
        const resendApiKey = (process.env.RESEND_API_KEY || '').trim();
        const fromAddress = (
          process.env.RESEND_FROM_EMAIL ||
          'Portfolio Contact <onboarding@resend.dev>'
        ).trim();

        const upstream = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          signal: AbortSignal.timeout(10000),
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromAddress,
            to: [RECIPIENT_EMAIL],
            reply_to: email,
            subject: `[Portfolio] ${subject}`,
            text: [
              `Name: ${fullName}`,
              `Email: ${email}`,
              `Subject: ${subject}`,
              '',
              message,
            ].join('\n'),
          }),
        });

        if (!upstream.ok) {
          const upstreamErr = (await upstream.json().catch(() => null)) as
            | { message?: string }
            | null;
          const safeDetail =
            upstreamErr && typeof upstreamErr.message === 'string'
              ? upstreamErr.message.slice(0, 180)
              : '';
          const isInvalidKey =
            upstream.status === 401 ||
            upstream.status === 403 ||
            /api key is invalid/i.test(safeDetail);
          res.status(502).json({
            ok: false,
            delivered: false,
            provider: 'resend',
            code: isInvalidKey ? 'INVALID_API_KEY' : 'UPSTREAM_REJECTED',
            error: safeDetail
              ? `Email delivery failed: ${safeDetail}`
              : 'Email service rejected the delivery request.',
          });
          return;
        }

        res.json({ ok: true, delivered: true, provider: 'resend' });
        return;
      }

      const formspreeUrl = getValidatedFormspreeUrl(
        process.env.FORMSPREE_ENDPOINT
      );
      if (!formspreeUrl) {
        res.status(503).json({
          ok: false,
          delivered: false,
          configured: false,
          code: 'NOT_CONFIGURED',
          error: 'Formspree endpoint is invalid or not configured.',
        });
        return;
      }

      const upstream = await fetch(formspreeUrl, {
        method: 'POST',
        signal: AbortSignal.timeout(10000),
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: fullName,
          email,
          subject,
          message,
        }),
      });

      if (!upstream.ok) {
        res.status(502).json({
          ok: false,
          delivered: false,
          provider: 'formspree',
          code: 'UPSTREAM_REJECTED',
          error: 'Formspree could not process the submission.',
        });
        return;
      }

      res.json({ ok: true, delivered: true, provider: 'formspree' });
    } catch {
      res.status(502).json({
        ok: false,
        delivered: false,
        code: 'UPSTREAM_UNREACHABLE',
        error: 'Unable to reach the configured email delivery service.',
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
        return;
      }
      res.status(404).send('Build output not found.');
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
