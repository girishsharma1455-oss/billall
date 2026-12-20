import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { config } from './config.js';

export type LeadInput = {
  name: string;
  email: string;
  company?: string;
  teamSize?: string;
  message?: string;
  source?: string;
};

export type Lead = LeadInput & {
  id: string;
  email: string;
  createdAt: string;
  updatedAt: string;
};

function readAll(): Lead[] {
  try {
    const raw = fs.readFileSync(config.dataFile, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Lead[]) : [];
  } catch {
    return [];
  }
}

function writeAll(leads: Lead[]): void {
  fs.mkdirSync(path.dirname(config.dataFile), { recursive: true });
  const tmp = `${config.dataFile}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(leads, null, 2), 'utf8');
  fs.renameSync(tmp, config.dataFile);
}

export function countLeads(): number {
  return readAll().length;
}

export function listLeads(): Lead[] {
  return readAll().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function upsertLead(input: LeadInput): { lead: Lead; created: boolean } {
  const leads = readAll();
  const email = input.email.trim().toLowerCase();
  const now = new Date().toISOString();
  const clean: LeadInput = {
    name: input.name.trim(),
    email,
    company: input.company?.trim() || undefined,
    teamSize: input.teamSize?.trim() || undefined,
    message: input.message?.trim() || undefined,
    source: input.source?.trim() || 'landing',
  };

  const existing = leads.find((l) => l.email.toLowerCase() === email);
  if (existing) {
    Object.assign(existing, clean, { updatedAt: now });
    writeAll(leads);
    return { lead: existing, created: false };
  }

  const lead: Lead = { id: randomUUID(), ...clean, createdAt: now, updatedAt: now };
  leads.push(lead);
  writeAll(leads);
  return { lead, created: true };
}
