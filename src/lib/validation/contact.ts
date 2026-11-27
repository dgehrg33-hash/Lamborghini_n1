import { z } from 'zod';
import { ContactSubmissionInput } from '../../types/automotive';

export function sanitizeText(value: string): string {
  return value
    .replace(/[<>]/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim();
}

export const contactSchema = z.object({
  fullName: z
    .string()
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(2, 'Please enter your full name (at least 2 characters).')
        .max(100, 'Full name must be under 100 characters.')
    ),
  email: z
    .string()
    .transform((v) => v.trim().toLowerCase())
    .pipe(
      z
        .string()
        .email('Please provide a valid email address.')
        .max(160, 'Email address is too long.')
    ),
  phone: z
    .string()
    .optional()
    .default('')
    .transform((v) => sanitizeText(v))
    .refine(
      (v) => v === '' || /^[+\d\s().-]{7,24}$/.test(v),
      'Please enter a valid telephone number or leave blank.'
    ),
  preferredModel: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(2, 'Please select a vehicle model.').max(100)),
  enquiryType: z.enum([
    'Private Commission',
    'Atelier Viewing',
    'Track Experience',
    'Press & Media',
  ]),
  region: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(2, 'Please select your region.').max(80)),
  message: z
    .string()
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(15, 'Please include at least 15 characters describing your commission or enquiry.')
        .max(2000, 'Message must not exceed 2,000 characters.')
    ),
  website: z.string().optional().default(''),
});

export interface ValidationResult {
  success: boolean;
  data?: ContactSubmissionInput;
  errors?: Record<string, string>;
  isSpam?: boolean;
}

export function validateContactSubmission(raw: unknown): ValidationResult {
  if (!raw || typeof raw !== 'object') {
    return {
      success: false,
      errors: { form: 'Invalid submission payload.' },
    };
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || 'form');
      if (!errors[key]) {
        errors[key] = issue.message;
      }
    }
    return { success: false, errors };
  }

  // Honeypot spam check: legitimate users never fill hidden `website` field
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return {
      success: false,
      isSpam: true,
      errors: { form: 'Submission rejected by automated spam protection.' },
    };
  }

  return {
    success: true,
    data: parsed.data,
  };
}
