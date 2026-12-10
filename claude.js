// Visago – funzione server (Vercel) che inoltra le richieste all'API di Anthropic.
// La chiave API resta qui sul server: non va mai messa in index.html.
module.exports = async function handler(req, res) {
  const allowed = process.env.ALLOWED_ORIGIN; // facoltativo, es. https://visago.vercel.app
  if (allowed && req.headers.origin && req.headers.origin !== allowed) {
    return res.status(403).json({ error: 'Origin not allowed' });
  }
  if (req.method === 'GET') return res.status(200).json({ ok: true });
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(500).json({ error: 'Missing ANTHROPIC_API_KEY' });

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const { messages, tier } = body;
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 40) {
    return res.status(400).json({ error: 'Bad request' });
  }
  const images = messages.flatMap(m => Array.isArray(m.content) ? m.content : []).filter(c => c && c.type === 'image');
  if (images.length > 5) return res.status(400).json({ error: 'Too many images' });

  const model = tier === 'complex'
    ? (process.env.MODEL_COMPLEX || process.env.MODEL || 'claude-sonnet-5-5')
    : (process.env.MODEL || 'claude-sonnet-5-5');

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json'
      },
      body: JSON.stringify({ model, max_tokens: 8000, messages })
    });
    const j = await r.json();
    if (!r.ok) {
      return res.status(r.status === 429 ? 429 : 502).json({ error: (j.error && j.error.message) || 'API error' });
    }
    const text = (j.content || []).filter(c => c.type === 'text').map(c => c.text).join('');
    return res.status(200).json({ text, truncated: j.stop_reason === 'max_tokens' });
  } catch (e) {
    return res.status(502).json({ error: 'Upstream error' });
  }
};
