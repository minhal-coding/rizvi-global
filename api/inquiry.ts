import { handleInquiry } from '../server/inquiry.ts';

// Vercel's edge replaces this header; direct Node hosting uses the socket address.
const handler = {
  fetch(request: Request) {
    const ip = request.headers.get('x-vercel-forwarded-for')?.split(',')[0].trim() || 'unknown';
    return handleInquiry(request, ip);
  },
};
export default handler;
