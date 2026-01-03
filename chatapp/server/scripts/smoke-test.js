// Automated smoke test for the chat backend
// Usage: node scripts/smoke-test.js

(async () => {
  // Provide a fetch-like function. Use global.fetch when available (Node 18+).
  // Otherwise use a minimal built-in http/https implementation.
  let fetchFn = global.fetch;
  if (!fetchFn) {
    const http = require('http');
    const https = require('https');
    fetchFn = (url, opts = {}) => {
      return new Promise((resolve, reject) => {
        try {
          const u = new URL(url);
          const lib = u.protocol === 'https:' ? https : http;
          const headers = opts.headers || {};
          const method = opts.method || 'GET';
          const body = opts.body;

          const req = lib.request(
            {
              hostname: u.hostname,
              port: u.port || (u.protocol === 'https:' ? 443 : 80),
              path: u.pathname + (u.search || ''),
              method,
              headers,
            },
            (res) => {
              let data = '';
              res.setEncoding('utf8');
              res.on('data', (chunk) => (data += chunk));
              res.on('end', () => {
                resolve({
                  status: res.statusCode,
                  text: async () => data,
                });
              });
            }
          );

          req.on('error', (err) => reject(err));
          if (body) req.write(body);
          req.end();
        } catch (err) {
          reject(err);
        }
      });
    };
  }

  const base = 'http://localhost:5000/api';
  const headers = { 'Content-Type': 'application/json' };

  const rand = Math.floor(Math.random() * 100000);
  const userA = { name: `Alice${rand}`, email: `alice${rand}@example.com`, password: 'password123' };
  const userB = { name: `Bob${rand}`, email: `bob${rand}@example.com`, password: 'password123' };

  const make = async (path, method = 'GET', body, token) => {
    const h = { ...headers };
    if (token) h.Authorization = `Bearer ${token}`;
    const res = await fetchFn(base + path, {
      method,
      headers: h,
      body: body ? JSON.stringify(body) : undefined,
    });
    const text = await res.text();
    let json = null;
    try { json = JSON.parse(text); } catch (e) { /* ignore */ }
    return { status: res.status, body: json ?? text };
  };

  console.log('Registering user A...', userA.email);
  const regA = await make('/auth/register', 'POST', userA);
  console.log('->', regA.status, regA.body?.message ?? regA.body?.user?.id ?? 'ok');
  if (regA.status >= 400) return process.exit(1);

  console.log('Registering user B...', userB.email);
  const regB = await make('/auth/register', 'POST', userB);
  console.log('->', regB.status, regB.body?.message ?? regB.body?.user?.id ?? 'ok');
  if (regB.status >= 400) return process.exit(1);

  const tokenA = regA.body.token;
  const tokenB = regB.body.token;
  const idA = regA.body.user.id;
  const idB = regB.body.user.id;

  console.log('Creating/accessing chat (A -> B)...');
  const chatRes = await make('/chat', 'POST', { userId: idB }, tokenA);
  console.log('->', chatRes.status);
  if (chatRes.status >= 400) return process.exit(1);
  const chatId = chatRes.body._id || chatRes.body.id;

  console.log('Sending message from A...');
  const sendRes = await make('/message', 'POST', { content: 'Hello from A', chatId }, tokenA);
  console.log('->', sendRes.status);
  if (sendRes.status >= 400) return process.exit(1);

  console.log('Fetching messages as B...');
  const fetchRes = await make(`/message/${chatId}`, 'GET', null, tokenB);
  console.log('->', fetchRes.status);
  if (fetchRes.status >= 400) return process.exit(1);

  console.log('Messages fetched:', Array.isArray(fetchRes.body) ? fetchRes.body.map(m => ({ id: m._id, content: m.content, sender: m.sender?.email || m.sender?.name })) : fetchRes.body);

  console.log('SMOKE TEST SUCCESS');
  process.exit(0);
})();
