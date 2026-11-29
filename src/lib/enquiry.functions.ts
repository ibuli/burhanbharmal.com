import { createServerFn } from '@tanstack/react-start';
import { enquirySiteKey, type EnquiryBindings } from './enquiry.server';

export const getEnquirySiteKey = createServerFn({ method: 'GET' }).handler(async () => {
  const { env } = await import('cloudflare:workers');
  return enquirySiteKey(env as EnquiryBindings);
});
