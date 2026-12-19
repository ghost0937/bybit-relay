const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
if (req.url === '/health' || req.url === '/') {
res.writeHead(200, { 'Content-Type': 'text/plain' });
return res.end('OK');
}
if (!req.url.startsWith('/v5/market/')) {
res.writeHead(403, { 'Content-Type': 'application/json' });
return res.end(JSON.stringify({ error: 'Allowed path: /v5/market/* only' }));
}
const hosts = ['https://api.bybit.com', 'https://api.bybit.kz'];
for (const host of hosts) {
try {
const r = await fetch(host + req.url, {
headers: { 'User-Agent': 'Mozilla/5.0' }
});
const body = await r.text();
if (r.status === 200) {
res.writeHead(200, { 'Content-Type': 'application/json' });
return res.end(body);
}
} catch (e) {}
}
res.writeHead(502, { 'Content-Type': 'application/json' });
res.end(JSON.stringify({ error: 'Upstream Bybit failed' }));
});

server.listen(PORT, () => console.log('Bybit relay running on ' + PORT));
