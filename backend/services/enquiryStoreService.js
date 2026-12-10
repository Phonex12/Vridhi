import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STORE_PATH = path.resolve(__dirname, '..', 'data', 'enquiries.json');

export function generateReferenceId() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `DC-${y}${m}${d}-${rand}`;
}

export async function saveEnquiryRecord(enquiry) {
  let existing = [];
  try {
    const raw = await fs.readFile(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch (err) {
    if (err.code !== 'ENOENT') {
      throw err;
    }
  }

  const record = {
    referenceId: generateReferenceId(),
    receivedAt: new Date().toISOString(),
    emailProviderDelivered: process.env.EMAIL_PROVIDER_ENABLED === 'true',
    ...enquiry,
  };

  existing.push(record);
  await fs.writeFile(STORE_PATH, JSON.stringify(existing, null, 2), 'utf8');
  return record;
}
