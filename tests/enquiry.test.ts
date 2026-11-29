import { expect, test } from 'bun:test';
import { handleEnquiry } from '../src/lib/enquiry.server';

const url = 'https://burhanbharmal.com/api/enquiry';
const input = {
  name: 'Alex',
  email: 'alex@example.com',
  details: 'A new product with a complex bookmark workflow.',
  service: 'product',
  timeline: '',
  project: 'arkive',
  token: 'example-token',
};
const request = (body: string, origin = 'https://burhanbharmal.com') =>
  new Request(url, {
    method: 'POST',
    headers: {
      Origin: origin,
      'CF-Connecting-IP': '192.0.2.1',
      'Content-Type': 'application/json',
    },
    body,
  });

function fixture({
  rateAllowed = true,
  hostname = 'burhanbharmal.com',
  action = 'website_enquiry',
  success = true,
  sendFails = false,
} = {}) {
  const sent: EmailMessageBuilder[] = [];
  const verify: typeof fetch = Object.assign(
    async (_url: Parameters<typeof fetch>[0], options?: RequestInit) => {
      expect((options?.body as URLSearchParams | undefined)?.get('response')).toBe(input.token);
      return Response.json({ success, hostname, action });
    },
    fetch,
  );
  return {
    sent,
    verify,
    env: {
      TURNSTILE_SITE_KEY: 'example-site-key',
      TURNSTILE_SECRET: 'example-secret',
      ENQUIRY_LIMIT: { limit: async () => ({ success: rateAllowed }) },
      ENQUIRY_EMAIL: {
        send: async (message: EmailMessage | EmailMessageBuilder) => {
          if (sendFails) throw new Error('Provider failure');
          if ('subject' in message) sent.push(message);
          return { messageId: 'test-message' };
        },
      },
    },
  };
}

test('website enquiry sends only to the portfolio inbox and includes the case study', async () => {
  const { sent, env, verify } = fixture();
  const response = await handleEnquiry(request(JSON.stringify(input)), env, verify);
  expect(response.status).toBe(200);
  expect(response.headers.get('Cache-Control')).toBe('no-store');
  expect(sent).toHaveLength(1);
  expect(sent[0].to).toBe('bharmal.burhan@hotmail.com');
  expect(sent[0].replyTo).toBe(input.email);
  expect(sent[0].subject).toBe('[Website enquiry] Arkive');
  expect(sent[0].text).toContain('Portfolio reference: Arkive');
});

test('website enquiry rejects invalid origins, oversized and invalid fields, and missing config', async () => {
  const { sent, env, verify } = fixture();
  for (const [req, status, bindings] of [
    [request(JSON.stringify(input), 'https://example.net'), 403, env],
    [request(JSON.stringify({ ...input, details: 'x'.repeat(13_000) })), 400, env],
    [
      request(JSON.stringify({ ...input, email: 'alex@example.com\r\nBcc: attacker@example.com' })),
      400,
      env,
    ],
    [request(JSON.stringify({ ...input, to: 'attacker@example.com' })), 400, env],
    [request(JSON.stringify({ ...input, project: 'unlisted-project' })), 400, env],
    [request(JSON.stringify(input)), 503, {}],
  ] as const) {
    expect((await handleEnquiry(req, bindings, verify)).status).toBe(status);
  }
  expect(sent).toHaveLength(0);
});

test('website enquiry requires a matching Turnstile token and enforces throttling', async () => {
  for (const [settings, status] of [
    [{ hostname: 'other.example' }, 403],
    [{ action: 'other_form' }, 403],
    [{ success: false }, 403],
    [{ rateAllowed: false }, 429],
    [{ sendFails: true }, 503],
  ] as const) {
    const { sent, env, verify } = fixture(settings);
    expect((await handleEnquiry(request(JSON.stringify(input)), env, verify)).status).toBe(status);
    expect(sent).toHaveLength(0);
  }
});
