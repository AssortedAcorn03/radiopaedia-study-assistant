const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = process.env.PORT || 3456;

// Configure via environment variables for sharing/deployment
const CONFIG = {
  clientId: process.env.RADIOPAEDIA_CLIENT_ID || '',
  clientSecret: process.env.RADIOPAEDIA_CLIENT_SECRET || '',
  redirectUri: process.env.RADIOPAEDIA_REDIRECT_URI || 'urn:ietf:wg:oauth:2.0:oob',
  tokenUrl: 'https://production.radiopaedia.org/oauth/token',
  apiBase: 'https://production.radiopaedia.org/api/v1'
};

let tokenStore = {
  accessToken: null,
  refreshToken: null,
  expiresAt: null
};

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml'
};

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

async function handleOAuthExchange(req, res) {
  try {
    const { code } = await readBody(req);
    if (!code) return sendJson(res, 400, { error: 'Authorization code is required' });

    const params = new URLSearchParams({
      client_id: CONFIG.clientId,
      client_secret: CONFIG.clientSecret,
      code: code.trim(),
      grant_type: 'authorization_code',
      redirect_uri: CONFIG.redirectUri
    });

    const response = await fetch(CONFIG.tokenUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString()
    });

    const data = await response.json();
    if (!response.ok) {
      return sendJson(res, response.status, { error: data.error_description || data.error || 'OAuth exchange failed', details: data });
    }

    tokenStore.accessToken = data.access_token;
    tokenStore.refreshToken = data.refresh_token || tokenStore.refreshToken;
    tokenStore.expiresAt = data.expires_in ? Date.now() + data.expires_in * 1000 : null;

    sendJson(res, 200, {
      connected: true,
      expiresAt: tokenStore.expiresAt,
      tokenType: data.token_type || 'Bearer',
      scope: data.scope || 'cases'
    });
  } catch (err) {
    sendJson(res, 500, { error: err.message });
  }
}

async function handleOAuthRefresh(req, res) {
  try {
    if (!tokenStore.refreshToken) {
      return sendJson(res, 400, { error: 'No refresh token available. Please authorize with a new code.' });
    }

    const params = new URLSearchParams({
      client_id: CONFIG.clientId,
      client_secret: CONFIG.clientSecret,
      refresh_token: tokenStore.refreshToken,
      grant_type: 'refresh_token'
    });

    const response = await fetch(CONFIG.tokenUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString()
    });

    const data = await response.json();
    if (!response.ok) {
      return sendJson(res, response.status, { error: data.error_description || data.error || 'Token refresh failed' });
    }

    tokenStore.accessToken = data.access_token;
    tokenStore.refreshToken = data.refresh_token || tokenStore.refreshToken;
    tokenStore.expiresAt = data.expires_in ? Date.now() + data.expires_in * 1000 : null;

    sendJson(res, 200, {
      connected: true,
      expiresAt: tokenStore.expiresAt
    });
  } catch (err) {
    sendJson(res, 500, { error: err.message });
  }
}

async function handleApiProxy(req, res, parsedUrl) {
  const endpoint = parsedUrl.query.endpoint;
  if (!endpoint) return sendJson(res, 400, { error: 'Missing endpoint parameter' });

  if (!tokenStore.accessToken) {
    return sendJson(res, 401, { error: 'Not authenticated with Radiopaedia OAuth. Paste your Authorization Code first.' });
  }

  try {
    const targetUrl = `${CONFIG.apiBase}/${endpoint.replace(/^\/+/, '')}`;
    const response = await fetch(targetUrl, {
      headers: {
        'Authorization': `Bearer ${tokenStore.accessToken}`,
        'Accept': 'application/json'
      }
    });
    const text = await response.text();
    let data;
    try { data = JSON.parse(text); } catch { data = { raw: text }; }
    sendJson(res, response.status, data);
  } catch (err) {
    sendJson(res, 500, { error: err.message });
  }
}

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  if (pathname === '/api/status' && req.method === 'GET') {
    return sendJson(res, 200, {
      clientId: CONFIG.clientId,
      redirectUri: CONFIG.redirectUri,
      connected: Boolean(tokenStore.accessToken),
      expiresAt: tokenStore.expiresAt
    });
  }

  if (pathname === '/api/oauth/exchange' && req.method === 'POST') {
    return handleOAuthExchange(req, res);
  }

  if (pathname === '/api/oauth/refresh' && req.method === 'POST') {
    return handleOAuthRefresh(req, res);
  }

  if (pathname === '/api/proxy' && req.method === 'GET') {
    return handleApiProxy(req, res, parsedUrl);
  }

  // Serve static files from public/
  let filePath = path.join(__dirname, 'public', pathname === '/' ? 'index.html' : pathname);
  if (!filePath.startsWith(path.join(__dirname, 'public'))) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      return res.end('Not found');
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`Radiopaedia Study Assistant running at http://localhost:${PORT}`);
});
