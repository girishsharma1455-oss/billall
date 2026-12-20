import express from 'express';
import cors from 'cors';
import { timingSafeEqual } from 'node:crypto';
import { z } from 'zod';
import { config } from './config.js';
import { countLeads, listLeads, upsertLead } from './store.js';

const app = express();
app.disable('x-powered-by');
app.use(
  cors({
    origin(origin, cb) {
      if (!origin) return cb(null, true);
      if (config.corsOrigins.includes(origin)) return cb(null, true);
      if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return cb(null, true);
      return cb(null, false);
    },
  }),
);
app.use(express.json({ limit: '64kb' }));

// Simple in-memory rate limiter: max 10 lead submissions per IP per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 10;
const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (!times.some((t) => now - t < WINDOW_MS)) hits.delete(key);
    }
  }
  return false;
}

const leadSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(120),
  email: z.string().trim().email('Please enter a valid work email.').max(200),
  company: z.string().trim().max(160).optional().default(''),
  teamSize: z.enum(['', '1-10', '11-50', '51-200', '201-1000', '1000+']).optional().default(''),
  message: z.string().trim().max(2000, 'Message is too long.').optional().default(''),
  source: z.string().trim().max(60).optional().default('landing'),
  // Honeypot field: real users never fill this in.
  website: z.string().max(200).optional().default(''),
});

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'invoiceflow-landing-api', leads: countLeads(), time: new Date().toISOString() });
});

app.post('/api/leads', (req, res) => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  if (rateLimited(ip)) {
    return res.status(429).json({ error: { code: 'rate_limited', message: 'Too many requests. Please try again in a few minutes.' } });
  }

  const parsed = leadSchema.safeParse(req.body ?? {});
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return res.status(400).json({ error: { code: 'validation_error', message: issue?.message || 'Invalid request.' } });
  }

  const data = parsed.data;
  // Silently accept honeypot submissions without storing them.
  if (data.website) {
    return res.status(201).json({ ok: true, message: "Thanks! We'll be in touch shortly." });
  }

  const { lead, created } = upsertLead({
    name: data.name,
    email: data.email,
    company: data.company,
    teamSize: data.teamSize,
    message: data.message,
    source: data.source || 'landing',
  });

  console.log(`[landing-api] lead ${created ? 'created' : 'updated'}: ${lead.email}`);
  return res.status(created ? 201 : 200).json({
    ok: true,
    id: lead.id,
    created,
    message: "Thanks! We'll get back to you within one business day.",
  });
});

function requireAdmin(req: express.Request): boolean {
  if (!config.adminToken) return false;
  const header = String(req.headers.authorization || '');
  const bearer = header.toLowerCase().startsWith('bearer ') ? header.slice(7).trim() : '';
  const provided = bearer || String(req.headers['x-admin-token'] || '');
  if (!provided) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(config.adminToken);
  return a.length === b.length && timingSafeEqual(a, b);
}

app.get('/api/leads', (req, res) => {
  if (!config.adminToken) {
    return res.status(503).json({ error: { code: 'admin_disabled', message: 'Lead listing is disabled. Set ADMIN_TOKEN in landing/backend/.env to enable it.' } });
  }
  if (!requireAdmin(req)) {
    return res.status(401).json({ error: { code: 'unauthorized', message: 'Invalid admin token.' } });
  }
  const items = listLeads();
  return res.json({ items, count: items.length });
});

app.use((_req, res) => {
  res.status(404).json({ error: { code: 'not_found', message: 'Route not found' } });
});

app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  if (err instanceof SyntaxError) {
    return res.status(400).json({ error: { code: 'invalid_json', message: 'Request body must be valid JSON.' } });
  }
  console.error('[landing-api] unhandled error:', err);
  return res.status(500).json({ error: { code: 'internal_error', message: 'Internal server error' } });
});

const server = app.listen(config.port, () => {
  console.log(`[landing-api] listening on http://localhost:${config.port}`);
  console.log(`[landing-api] leads file: ${config.dataFile}`);
});

function shutdown() {
  server.close();
  process.exit(0);
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
