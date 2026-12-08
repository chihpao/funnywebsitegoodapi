const origin = 'https://backend-chatbot-psi.vercel.app';

// Respond with our JSON, never redirect or return HTML, upstream headers, or cookies.
export function jsonEndpoint(endpoint, method) {
  return async function handler(req, res) {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    if (req.method !== method) {
      res.setHeader('Allow', method);
      return res.status(405).json({ error: 'Method not allowed' });
    }
    let body;
    if (method === 'POST') {
      const contentType = req.headers['content-type'] || '';
      if (!/^application\/json(?:;|$)/i.test(contentType)) {
        return res.status(415).json({ error: 'JSON required' });
      }
      const message = req.body?.message;
      if (typeof message !== 'string' || !message.trim() || message.length > 4000) {
        return res.status(400).json({ error: 'Message must contain 1–4000 characters' });
      }
      body = JSON.stringify({ message });
    }
    try {
      const upstream = await fetch(new URL('/api/' + endpoint, origin), {
        method, body, redirect: 'error', signal: AbortSignal.timeout(method === 'POST' ? 24000 : 4500),
        headers: { Accept: 'application/json', ...(body ? { 'Content-Type': 'application/json' } : {}) },
      });
      if (!/^application\/(?:json|[\w.+-]+\+json)(?:;|$)/i.test(upstream.headers.get('content-type') || '')) {
        throw new Error('Non-JSON upstream');
      }
      if (!upstream.ok) {
        return res.status(upstream.status === 429 ? 429 : 502).json({ error: '服務暫時無法使用' });
      }
      return res.status(200).json(await upstream.json());
    } catch {
      return res.status(502).json({ error: '服務暫時無法使用' });
    }
  };
}
