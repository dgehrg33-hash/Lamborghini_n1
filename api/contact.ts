import crypto from 'crypto';
import { validateContactSubmission } from '../src/lib/validation/contact';

interface VercelRequest {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
}

interface VercelResponse {
  status(code: number): VercelResponse;
  json(payload: unknown): void;
  setHeader(name: string, value: string): void;
}

const rateBuckets = new Map<string, number[]>();

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ success: false, message: 'Method not allowed.' });
    return;
  }

  const forwarded = req.headers['x-forwarded-for'];
  const ip = Array.isArray(forwarded) ? forwarded[0] : (forwarded ?? 'unknown').split(',')[0].trim();
  const now = Date.now();
  const recent = (rateBuckets.get(ip) ?? []).filter((ts) => now - ts < 600_000);
  if (recent.length >= 10) {
    res.status(429).json({
      success: false,
      message: 'Too many requests. Please wait a few minutes and try again.',
    });
    return;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);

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

  try {
    const supabaseUrl = process.env.SUPABASE_URL?.trim();
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
    let persistedTo: 'memory' | 'supabase' = 'memory';

    if (supabaseUrl && serviceKey) {
      const response = await fetch(`${supabaseUrl.replace(/\/+$/, '')}/rest/v1/contact_enquiries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          reference_id: referenceId,
          full_name: validation.data.fullName,
          email: validation.data.email,
          phone: validation.data.phone ?? '',
          preferred_model: validation.data.preferredModel,
          enquiry_type: validation.data.enquiryType,
          region: validation.data.region,
          message: validation.data.message,
          created_at: timestamp,
        }),
      });
      if (!response.ok) {
        throw new Error(`Supabase HTTP ${response.status}`);
      }
      persistedTo = 'supabase';
    }

    res.status(201).json({
      success: true,
      referenceId,
      timestamp,
      persistedTo,
      message: 'Your private commission dossier has been registered with the Valmora Atelier.',
    });
  } catch (error) {
    console.error('Vercel /api/contact error:', error);
    res.status(502).json({
      success: false,
      message: 'Unable to register your enquiry right now. Please try again shortly.',
    });
  }
}
