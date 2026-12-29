import './alert';

// The AI helpers need a private key, so they politely decline here.
const realFetch = window.fetch.bind(window);
window.fetch = (url, options) =>
  String(url).includes('api.groq.com')
    ? Promise.resolve(new Response(JSON.stringify({ error: { message: 'AI suggestions are switched off in this demo.' } }), { status: 503 }))
    : realFetch(url, options);

require('../index');
