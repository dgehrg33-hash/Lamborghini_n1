import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateContactSubmission } from './contact';

test('sanitizeText strips angle brackets and control characters', () => {
  assert.equal(sanitizeText('  <script>alert(1)</script> Hello  '), 'scriptalert(1)/script Hello');
});

test('validateContactSubmission accepts valid bespoke commission enquiry', () => {
  const result = validateContactSubmission({
    fullName: 'Marco Bellini',
    email: 'MARCO@BELLINI.IT',
    phone: '+39 051 681 7611',
    preferredModel: 'Valmora V12 Stradale',
    enquiryType: 'Private Commission',
    region: 'Europe',
    message: 'Interested in scheduling an Ad Personam specification session in Q1.',
    website: '',
  });

  assert.equal(result.success, true);
  assert.equal(result.data?.email, 'marco@bellini.it');
  assert.equal(result.data?.fullName, 'Marco Bellini');
});

test('validateContactSubmission rejects invalid email and short message', () => {
  const result = validateContactSubmission({
    fullName: 'A',
    email: 'not-an-email',
    preferredModel: 'Valmora V12 Stradale',
    enquiryType: 'Atelier Viewing',
    region: 'North America',
    message: 'Hi',
  });

  assert.equal(result.success, false);
  assert.ok(result.errors?.fullName);
  assert.ok(result.errors?.email);
  assert.ok(result.errors?.message);
});

test('validateContactSubmission blocks honeypot spam payloads', () => {
  const result = validateContactSubmission({
    fullName: 'Bot User',
    email: 'bot@example.com',
    preferredModel: 'Corsa V8 Twin-Turbo',
    enquiryType: 'Press & Media',
    region: 'Asia Pacific',
    message: 'Automated spam message attempting to bypass validation checks.',
    website: 'https://spam-links.example',
  });

  assert.equal(result.success, false);
  assert.equal(result.isSpam, true);
});
