import 'dotenv/config';
import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { validateContactSubmission } from './src/lib/validation/contact';
import { VEHICLES } from './src/lib/data/vehicles';
import { ContactApiResponse } from './src/types/automotive';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface StoredEnquiry {
  referenceId: string;
  timestamp: string;
  fullName: string;
  email: string;
  phone: string;
  preferredModel: string;
  enquiryType: string;
  region: string;
  message: string;
}

const enquiryLedger: StoredEnquiry[] = [];
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 10;

function isRateLimited(clientIp: string): boolean {
  const now = Date.now();
  const recent = (rateLimitMap.get(clientIp) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitMap.set(clientIp, recent);
    return true;
  }
  recent.push(now);
  rateLimitMap.set(clientIp, recent);
  return false;
}

async function persistToSupabase(record: StoredEnquiry): Promise<boolean> {
  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!supabaseUrl || !serviceKey) {
    return false;
  }

  const endpoint = `${supabaseUrl.replace(/\/+$/, '')}/rest/v1/contact_enquiries`;
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      reference_id: record.referenceId,
      full_name: record.fullName,
      email: record.email,
      phone: record.phone,
      preferred_model: record.preferredModel,
      enquiry_type: record.enquiryType,
      region: record.region,
      message: record.message,
      created_at: record.timestamp,
    }),
  });

  if (!response.ok) {
    throw new Error(`Supabase persistence failed with HTTP ${response.status}`);
  }
  return true;
}

async function sendNotificationEmail(record: StoredEnquiry): Promise<void> {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const recipient = process.env.CONTACT_RECIPIENT_EMAIL?.trim();
  if (!resendKey || !recipient) {
    return;
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${resendKey}`,
    },
    body: JSON.stringify({
      from: 'Automobili Valmora Atelier <onboarding@resend.dev>',
      to: [recipient],
      subject: `[${record.referenceId}] ${record.enquiryType} — ${record.preferredModel}`,
      text: [
        `Reference: ${record.referenceId}`,
        `Name: ${record.fullName}`,
        `Email: ${record.email}`,
        `Phone: ${record.phone || 'Not provided'}`,
        `Model: ${record.preferredModel}`,
        `Region: ${record.region}`,
        '',
        record.message,
      ].join('\n'),
    }),
  });

  if (!response.ok) {
    throw new Error(`Email dispatch failed with HTTP ${response.status}`);
  }
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.status(200).json({
      status: 'ok',
      service: 'automobili-valmora-api',
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/models', (_req: Request, res: Response) => {
    res.status(200).json({ models: VEHICLES });
  });

  app.post('/api/contact', async (req: Request, res: Response<ContactApiResponse>) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        success: false,
        message: 'Too many commission requests from this address. Please wait several minutes before trying again.',
      });
      return;
    }

    const validation = validateContactSubmission(req.body);
    if (!validation.success || !validation.data) {
      res.status(400).json({
        success: false,
        message: 'Please review the highlighted fields and correct your enquiry details.',
        errors: validation.errors,
      });
      return;
    }

    const referenceId = `VLM-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const timestamp = new Date().toISOString();
    const record: StoredEnquiry = {
      referenceId,
      timestamp,
      fullName: validation.data.fullName,
      email: validation.data.email,
      phone: validation.data.phone ?? '',
      preferredModel: validation.data.preferredModel,
      enquiryType: validation.data.enquiryType,
      region: validation.data.region,
      message: validation.data.message,
    };

    try {
      const savedToSupabase = await persistToSupabase(record);
      if (!savedToSupabase) {
        enquiryLedger.push(record);
        if (enquiryLedger.length > 500) {
          enquiryLedger.shift();
        }
      }
      await sendNotificationEmail(record);

      res.status(201).json({
        success: true,
        referenceId,
        timestamp,
        persistedTo: savedToSupabase ? 'supabase' : 'memory',
        message: 'Your private commission dossier has been registered with the Valmora Atelier.',
      });
    } catch (error) {
      console.error('Contact API error:', error);
      res.status(502).json({
        success: false,
        message: 'We could not register your enquiry at this moment. Please try again shortly.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Automobili Valmora server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
