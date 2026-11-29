import { z } from 'zod';
import { enquiryAction, enquiryEmail, findEnquiryProject } from './enquiry';
import { services } from './services';
import { profile, SITE_URL } from './site';

export type EnquiryBindings = {
  ENQUIRY_EMAIL?: SendEmail;
  ENQUIRY_LIMIT?: RateLimit;
  TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET?: string;
};

export function enquirySiteKey(env: EnquiryBindings) {
  return env.ENQUIRY_EMAIL && env.ENQUIRY_LIMIT && env.TURNSTILE_SECRET
    ? env.TURNSTILE_SITE_KEY || null
    : null;
}

const limitBytes = 12 * 1024;
const inputSchema = z.strictObject({
  name: z.string().trim().min(1).max(100),
  email: z
    .email()
    .max(254)
    .refine((value) => !/[\r\n]/.test(value)),
  service: z
    .string()
    .max(100)
    .refine((value) => !value || services.some(({ id }) => id === value)),
  details: z.string().trim().min(20).max(2000),
  timeline: z.string().trim().max(200),
  project: z
    .string()
    .max(80)
    .refine((value) => !value || !!findEnquiryProject(value)),
  token: z.string().min(1).max(2048),
});

async function readInput(request: Request) {
  if (Number(request.headers.get('Content-Length')) > limitBytes) return null;
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let size = 0;
  let body = '';
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limitBytes) {
        await reader.cancel();
        return null;
      }
      body += decoder.decode(value, { stream: true });
    }
    return inputSchema.safeParse(JSON.parse(body + decoder.decode()));
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

function reply(status: number, message: string, headers?: Record<string, string>) {
  return Response.json(
    { message },
    { status, headers: { 'Cache-Control': 'no-store', ...headers } },
  );
}

export async function handleEnquiry(request: Request, env: EnquiryBindings, verify = fetch) {
  if (request.method !== 'POST') return reply(405, 'Use POST.', { Allow: 'POST' });
  if (
    new URL(request.url).origin !== SITE_URL ||
    request.headers.get('Origin') !== SITE_URL ||
    request.headers.get('Sec-Fetch-Site') === 'cross-site'
  ) {
    return reply(403, 'Please submit from the website.');
  }
  if (request.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json') {
    return reply(415, 'Unsupported request format.');
  }

  const { ENQUIRY_EMAIL: email, ENQUIRY_LIMIT: limiter, TURNSTILE_SECRET: secret } = env;
  if (!email || !limiter || !secret || !enquirySiteKey(env)) {
    return reply(503, 'Direct delivery is unavailable. You can open an email draft instead.');
  }

  const ip = request.headers.get('CF-Connecting-IP');
  if (!ip) return reply(403, 'Please submit from the website.');
  try {
    if (!(await limiter.limit({ key: ip })).success) {
      return reply(429, 'Too many attempts. Please wait a minute.', { 'Retry-After': '60' });
    }
    const input = await readInput(request);
    if (!input?.success) return reply(400, 'Check the fields and try again.');

    const verification = await verify('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: input.data.token, remoteip: ip }),
      signal: AbortSignal.timeout(5000),
    });
    if (!verification.ok) return reply(503, 'Verification is temporarily unavailable. Try again.');
    const challenge = (await verification.json()) as {
      success?: boolean;
      action?: string;
      hostname?: string;
    };
    if (
      challenge.success !== true ||
      challenge.action !== enquiryAction ||
      challenge.hostname !== new URL(SITE_URL).hostname
    ) {
      return reply(403, 'Verification expired or failed. Please try again.');
    }

    const { subject, body } = enquiryEmail({
      ...input.data,
      service: services.find(({ id }) => id === input.data.service)?.title || '',
    });
    await email.send({
      from: { email: 'website@burhanbharmal.com', name: 'Burhan Bharmal Website' },
      to: profile.email,
      replyTo: input.data.email,
      subject,
      text: body,
    });
    return reply(200, 'Thanks. Your enquiry was sent.');
  } catch {
    return reply(503, 'We couldn’t confirm delivery. You can try again or open an email draft.');
  }
}
