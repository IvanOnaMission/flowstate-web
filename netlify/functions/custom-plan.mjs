// GET /.netlify/functions/custom-plan?slug=…  JSON for the /plan/<slug>/ shell.
// Demo needs no stored lead. Any other slug is written when the quiz answers arrive.
import {planResponse} from '../lib/custom-plan-store.mjs';

export default function handler(req) {
  if (req.method !== 'GET') return new Response('method', {status: 405});
  return planResponse(req);
}
