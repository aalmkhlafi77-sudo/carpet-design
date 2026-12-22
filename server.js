import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

// Serve modular ROKA engines (no root secrets exposed)
app.use('/engines', express.static(path.join(__dirname, 'public', 'engines')));
// Serve only the gallery renderer's local Three.js module files (no CDN / node_modules exposure).
app.get('/vendor/three/:file', (req, res) => {
  if (!['three.module.js', 'three.core.js'].includes(req.params.file)) return res.sendStatus(404);
  res.type('application/javascript');
  res.sendFile(path.join(__dirname, 'node_modules', 'three', 'build', req.params.file));
});
app.get('/vendor/qrcode.mjs', (_req, res) => {
  res.type('application/javascript');
  res.sendFile(path.join(__dirname, 'node_modules', 'qrcode-generator', 'dist', 'qrcode.mjs'));
});

app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.use((_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Carpet Studio listening on http://${HOST}:${PORT}`);
});
