// LES Industries · Audio Enterprise Department · Hertz server — static files, Range video streaming & .hzfx downloads
const http = require('http'), fs = require('fs'), path = require('path');
const root = __dirname, port = process.env.PORT || 5173;
const UPLOADS_LOCKED = true; // Flip to false upon official release to open community .hzfx submissions
const commDir = path.join(root, 'downloads', 'community');
const commIcons = path.join(root, 'assets', 'hub-icons', 'community');
const commFile = path.join(root, 'data', 'community.json');
const profFile = path.join(root, 'data', 'profiles.json');
fs.mkdirSync(commDir, { recursive: true });
fs.mkdirSync(commIcons, { recursive: true });
if (!fs.existsSync(commFile)) fs.writeFileSync(commFile, '[]');
if (!fs.existsSync(profFile)) fs.writeFileSync(profFile, '{}');

const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8', '.mp4': 'video/mp4',
  '.hzfx': 'application/octet-stream'
};

const json = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify(obj)); };

http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);

  if (req.method === 'GET' && urlPath === '/api/community') {
    try { return json(res, 200, JSON.parse(fs.readFileSync(commFile, 'utf8'))); }
    catch { return json(res, 200, []); }
  }

  if (req.method === 'PATCH' && urlPath === '/api/community') {
    const chunks = []; req.on('data', c => chunks.push(c));
    req.on('end', () => {
      try {
        const b = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        const list = JSON.parse(fs.readFileSync(commFile, 'utf8'));
        const it = list.find(x => x.id === b.id);
        if (!it) return json(res, 404, { error: 'Not found' });
        if (b.name) it.name = String(b.name).slice(0, 60);
        if (b.category) it.category = String(b.category).slice(0, 32);
        if (b.description !== undefined) it.description = String(b.description).slice(0, 260);
        fs.writeFileSync(commFile, JSON.stringify(list, null, 2));
        return json(res, 200, it);
      } catch (e) { return json(res, 400, { error: e.message }); }
    });
    return;
  }

  if (req.method === 'DELETE' && urlPath === '/api/community') {
    const u = new URL(req.url, 'http://localhost');
    const id = u.searchParams.get('id');
    try {
      const list = JSON.parse(fs.readFileSync(commFile, 'utf8')).filter(x => x.id !== id);
      fs.writeFileSync(commFile, JSON.stringify(list, null, 2));
      return json(res, 200, { ok: true });
    } catch (e) { return json(res, 400, { error: e.message }); }
  }

  if (req.method === 'GET' && urlPath === '/api/profile') {
    const u = new URL(req.url, 'http://localhost');
    const uid = u.searchParams.get('uid');
    try { const all = JSON.parse(fs.readFileSync(profFile, 'utf8')); return json(res, 200, all[uid] || {}); }
    catch { return json(res, 200, {}); }
  }

  if (req.method === 'POST' && urlPath === '/api/profile') {
    const chunks = []; let total = 0;
    req.on('data', c => { total += c.length; if (total > 8 * 1024 * 1024) { req.destroy(); return; } chunks.push(c); });
    req.on('end', () => {
      try {
        const b = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        if (!b.uid) return json(res, 400, { error: 'Missing uid' });
        const all = JSON.parse(fs.readFileSync(profFile, 'utf8'));
        all[b.uid] = b;
        fs.writeFileSync(profFile, JSON.stringify(all, null, 2));
        return json(res, 200, b);
      } catch (e) { return json(res, 400, { error: e.message }); }
    });
    return;
  }

  if (req.method === 'POST' && urlPath === '/api/upload') {
    if (UPLOADS_LOCKED) return json(res, 403, { error: 'Community .hzfx uploads are locked until official release.' });
    const chunks = []; let total = 0;
    req.on('data', c => { total += c.length; if (total > 80 * 1024 * 1024) { req.destroy(); return; } chunks.push(c); });
    req.on('end', () => {
      try {
        const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        const safeName = (body.file || 'plugin.hzfx').replace(/[^a-zA-Z0-9._-]/g, '_').replace(/\.+$/, '');
        const fname = `${Date.now()}_${safeName.endsWith('.hzfx') ? safeName : safeName + '.hzfx'}`;
        const buf = Buffer.from(body.fileBase64 || '', 'base64');
        if (buf.length < 4 || buf[0] !== 0x50 || buf[1] !== 0x4b) return json(res, 400, { error: 'Not a valid .hzfx ZIP archive.' });
        fs.writeFileSync(path.join(commDir, fname), buf);
        let iconPath = 'assets/icon.png';
        if (body.iconBase64) {
          const iname = fname.replace(/\.hzfx$/, '.png');
          fs.writeFileSync(path.join(commIcons, iname), Buffer.from(body.iconBase64, 'base64'));
          iconPath = `assets/hub-icons/community/${iname}`;
        }
        const entry = {
          id: body.id || `community.${Date.now()}`,
          file: safeName.endsWith('.hzfx') ? safeName : safeName + '.hzfx',
          name: (body.name || 'Untitled Plugin').slice(0, 60),
          brand: (body.brand || body.author || 'Community').slice(0, 40),
          type: body.type === 'instrument' ? 'instrument' : 'effect',
          category: (body.category || 'Community').slice(0, 32),
          version: (body.version || '1.0.0').slice(0, 16),
          description: (body.description || 'Community .hzfx plugin').slice(0, 260),
          engine: body.engine || 'custom_wasm',
          params: Number(body.params) || 0,
          presets: Number(body.presets) || 0,
          sizeBytes: buf.length,
          icon: iconPath,
          shot: null,
          downloadUrl: `downloads/community/${fname}`,
          source: 'community',
          authorUid: (body.authorUid || '').slice(0, 80),
          author: (body.author || 'Creator').slice(0, 40),
          authorEmail: (body.authorEmail || '').slice(0, 80),
          createdAt: Date.now(),
          verified: !!body.wasmOk
        };
        const list = JSON.parse(fs.readFileSync(commFile, 'utf8'));
        list.unshift(entry);
        fs.writeFileSync(commFile, JSON.stringify(list, null, 2));
        return json(res, 200, entry);
      } catch (e) { return json(res, 400, { error: e.message || 'Upload failed' }); }
    });
    return;
  }

  let p = urlPath; if (p.endsWith('/')) p += 'index.html';
  const f = path.join(root, path.normalize(p).replace(/^(\.\.[\/\\])+/, ''));
  if (!f.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.stat(f, (e, st) => {
    if (e || !st.isFile()) { res.writeHead(404, { 'Content-Type': 'text/html' }); return res.end('<h1>404</h1><a href="/">Home</a>'); }
    const ext = path.extname(f).toLowerCase();
    const ct = types[ext] || 'application/octet-stream';
    const headers = { 'Content-Type': ct, 'Accept-Ranges': 'bytes' };
    if (ext === '.hzfx') headers['Content-Disposition'] = `attachment; filename="${path.basename(f)}"`;
    const range = req.headers.range;
    if (range) {
      const m = range.match(/bytes=(\d*)-(\d*)/);
      const start = m && m[1] ? parseInt(m[1], 10) : 0;
      const end = m && m[2] ? Math.min(parseInt(m[2], 10), st.size - 1) : st.size - 1;
      res.writeHead(206, { ...headers, 'Content-Range': `bytes ${start}-${end}/${st.size}`, 'Content-Length': end - start + 1 });
      return fs.createReadStream(f, { start, end }).pipe(res);
    }
    res.writeHead(200, { ...headers, 'Content-Length': st.size });
    fs.createReadStream(f).pipe(res);
  });
}).listen(port, () => console.log(`LES Industries · Hertz running at http://localhost:${port}`));
