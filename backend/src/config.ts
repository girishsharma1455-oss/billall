import 'dotenv/config';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

export const config = {
  root,
  port: Number(process.env.PORT ?? 4010),
  corsOrigins: (process.env.CORS_ORIGINS ?? 'http://localhost:3002')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  adminToken: process.env.ADMIN_TOKEN ?? '',
  dataFile: path.resolve(root, process.env.LEADS_FILE ?? './data/leads.json'),
};
