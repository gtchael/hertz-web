/* ==========================================================
   LES INDUSTRIES · HERTZ — Marketplace & Drag-and-Drop .hzfx Studio
   ========================================================== */
(async function () {
  const grid = document.getElementById('mgrid');
  if (!grid) return;

  const search = document.getElementById('msearch');
  const countEl = document.getElementById('mcount');
  const dropModal = document.getElementById('dropModal');
  const detModal = document.getElementById('detModal');
  const dragOverlay = document.getElementById('dragOverlay');
  /* Flip to false upon official release to unlock community .hzfx publishing */
  const UPLOADS_LOCKED = true;

  let allItems = [], activeFilter = 'all', query = '';
  let parsed = null; // currently dropped .hzfx

  const fmtSize = b => b >= 1024 * 1024 ? (b / 1024 / 1024).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB';
  const esc = s => String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  async function loadAll() {
    const base = Array.isArray(window.HERTZ_CATALOG) ? window.HERTZ_CATALOG : await fetch('data/marketplace.json').then(r => r.json()).catch(() => []);
    allItems = [...base];
    render();
    let comm = [];
    const fb = window.hertzAuth ? await window.hertzAuth.getFirebase() : null;
    if (fb) {
      try {
        const q = fb.fsMod.query(fb.fsMod.collection(fb.db, 'hzfx_plugins'), fb.fsMod.orderBy('createdAt', 'desc'));
        const snap = await Promise.race([
          fb.fsMod.getDocs(q),
          new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 4500))
        ]);
        comm = snap.docs.map(d => ({ docId: d.id, ...d.data() }));
      } catch (e) { console.warn('Community plugins unavailable yet:', e.message || e); }
    } else if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
      comm = await fetch('/api/community').then(r => r.ok ? r.json() : []).catch(() => []);
    }
    if (comm.length) {
      allItems = [...comm, ...base];
      render();
    }
  }

  function filtered() {
    return allItems.filter(it => {
      if (activeFilter === 'official' && it.source !== 'official') return false;
      if (activeFilter === 'converted' && it.source !== 'converted') return false;
      if (activeFilter === 'community' && it.source !== 'community') return false;
      if (activeFilter === 'instrument' && it.type !== 'instrument') return false;
      if (activeFilter === 'effect' && it.type !== 'effect') return false;
      if (query) {
        const hay = `${it.name} ${it.brand} ${it.category} ${it.description} ${it.author} ${it.type}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }

  function render() {
    const list = filtered();
    countEl.textContent = `${list.length} plugin${list.length === 1 ? '' : 's'} ready`;
    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:80px 20px;color:var(--mute)"><p style="font-size:20px;color:#fff;margin-bottom:10px">No plugins in this category yet.</p><p>${UPLOADS_LOCKED ? 'Community .hzfx uploads are locked and will open upon official release.' : 'Tap <b>+</b> to drop the first one into this category.'}</p></div>`;
      return;
    }
    grid.innerHTML = list.map((it, idx) => {
      const badgeCls = it.source === 'official' ? 'off' : (it.source === 'community' ? 'com' : '');
      const badgeTxt = it.source === 'official' ? 'Official HZ' : (it.source === 'community' ? 'Community' : '3rd-Party Test');
      const saved = window.hertzAuth && window.hertzAuth.isSaved(it.id);
      const authorHtml = it.authorUid
        ? `<a href="profile.html?u=${encodeURIComponent(it.authorUid)}">${esc(it.author || it.brand)}</a>`
        : esc(it.originalOwner || it.author || it.brand);
      const noticeHtml = it.disclaimer
        ? `<div style="font:11.5px/1.45 var(--mono);color:#a9afb8;background:#0d0e11;padding:8px 11px;border-radius:10px">Not made by LES Industries · Original by ${esc(it.originalOwner || it.brand)} (tested in-house)</div>`
        : '';
      return `<article class="mcard" data-idx="${idx}">
        <div class="mhead">
          ${it.shot ? `<img class="bgshot" src="${esc(it.shot)}" alt="${esc(it.name)}" loading="lazy"><img class="ic-mini" src="${esc(it.icon)}" alt="">` : `<img class="bigicon" src="${esc(it.icon)}" alt="${esc(it.name)}">`}
          <span class="badge-src ${badgeCls}">${badgeTxt}</span>
          <button class="bm-btn ${saved ? 'on' : ''}" type="button" data-bm="${esc(it.id)}" title="${saved ? 'Saved' : 'Save to profile'}" aria-label="Save plugin"><svg viewBox="0 0 24 24"><path d="M6 4h12v17l-6-4-6 4z"/></svg></button>
        </div>
        <div class="mbody">
          <div class="mtop">
            <div><h3>${esc(it.name)}</h3><div class="mby">by ${authorHtml} · v${esc(it.version)}</div></div>
            <span class="mcat">${esc(it.category || it.type)}</span>
          </div>
          <p class="mdesc">${esc(it.description || 'Self-contained .hzfx plugin for Hertz DAW.')}</p>
          ${noticeHtml}
          <div class="mspecs">
            <span>${it.params || 0} knobs</span>
            <span>${it.presets || 0} presets</span>
            <span style="margin-left:auto">${fmtSize(it.sizeBytes || 0)}</span>
          </div>
          <div class="mfoot">
            <a class="dl-btn" href="${esc(it.downloadUrl)}" download="${esc(it.file)}">Download .hzfx ↓</a>
            <button class="det-btn" type="button" data-inspect="${esc(it.id)}">Details</button>
          </div>
        </div>
      </article>`;
    }).join('');
  }

  /* Filters & search */
  document.querySelectorAll('.mfilt').forEach(b => b.addEventListener('click', () => {
    activeFilter = b.dataset.f;
    document.querySelectorAll('.mfilt').forEach(x => x.classList.toggle('on', x === b));
    render();
  }));
  search.addEventListener('input', () => { query = search.value.trim().toLowerCase(); render(); });

  /* Details modal + Bookmark save */
  grid.addEventListener('click', async e => {
    const bm = e.target.closest('[data-bm]');
    if (bm) {
      e.preventDefault();
      if (window.hertzAuth) {
        const added = await window.hertzAuth.toggleSavePlugin(bm.dataset.bm);
        bm.classList.toggle('on', !!added);
      }
      return;
    }
    const btn = e.target.closest('[data-inspect]'); if (!btn) return;
    const it = allItems.find(x => x.id === btn.dataset.inspect); if (!it) return;
    document.getElementById('detIcon').src = it.icon || 'assets/icon.png';
    document.getElementById('detTitle').textContent = it.name;
    document.getElementById('detSub').textContent = `${it.originalOwner || it.brand || it.author} · ${it.category} · ${it.type} · v${it.version}`;
    document.getElementById('detDesc').textContent = it.description || 'Self-contained .hzfx plugin ready for Hertz DAW.';
    const disc = document.getElementById('detDisclaimer');
    if (disc) {
      if (it.disclaimer) { disc.textContent = it.disclaimer; disc.style.display = 'block'; }
      else { disc.style.display = 'none'; }
    }
    document.getElementById('detMeta').innerHTML = `
      <span>ID: ${esc(it.id)}</span>
      <span>Engine: ${esc(it.engine || 'native')}</span>
      <span>${it.params || 0} parameters</span>
      <span>${it.presets || 0} presets</span>
      <span>${fmtSize(it.sizeBytes || 0)}</span>`;
    const shotWrap = document.getElementById('detShotWrap');
    if (it.shot) { shotWrap.style.display = 'block'; document.getElementById('detShot').src = it.shot; }
    else shotWrap.style.display = 'none';
    const dl = document.getElementById('detDl');
    dl.href = it.downloadUrl; dl.setAttribute('download', it.file);
    detModal.classList.add('on');
  });
  detModal.querySelector('[data-close-det]').addEventListener('click', () => detModal.classList.remove('on'));
  detModal.addEventListener('click', e => { if (e.target === detModal) detModal.classList.remove('on'); });

  /* Drop modal helpers */
  const dz = document.getElementById('dropzone');
  const fileIn = document.getElementById('hzfxInput');
  const dzPrev = document.getElementById('dzPreview');
  const dzErr = document.getElementById('dzErr');
  const pubBtn = document.getElementById('pubBtn');
  const prog = document.getElementById('dzProg');
  const progBar = prog.querySelector('i');

  const showDzErr = m => { dzErr.textContent = m || ''; dzErr.classList.toggle('on', !!m); };

  function resetDrop() {
    parsed = null; fileIn.value = '';
    dzPrev.classList.remove('on'); dz.style.display = 'block';
    document.getElementById('upFormFields').style.display = 'none';
    pubBtn.disabled = true; prog.classList.remove('on'); progBar.style.width = '0%';
    showDzErr('');
  }

  function openDrop(preFile) {
    if (UPLOADS_LOCKED) {
      dropModal.classList.add('on');
      if (window.hertzAuth && window.hertzAuth.toast) {
        window.hertzAuth.toast('Add Plugin is locked — opening upon release!');
      }
      return;
    }
    const u = window.hertzAuth ? window.hertzAuth.getUser() : null;
    if (!u) {
      window.hertzAuth.open(() => openDrop(preFile), 'up');
      return;
    }
    document.getElementById('upAuthorLabel').textContent = `Publishing as ${u.displayName || u.email}`;
    dropModal.classList.add('on');
    if (preFile) handleFile(preFile);
  }

  document.querySelectorAll('[data-open-drop]').forEach(b => b.addEventListener('click', () => openDrop()));
  dropModal.querySelector('[data-close-drop]').addEventListener('click', () => { dropModal.classList.remove('on'); resetDrop(); });
  dropModal.addEventListener('click', e => { if (e.target === dropModal) { dropModal.classList.remove('on'); resetDrop(); } });
  addEventListener('keydown', e => { if (e.key === 'Escape') { dropModal.classList.remove('on'); detModal.classList.remove('on'); } });

  /* Parse & validate real .hzfx ZIP in browser */
  async function handleFile(file) {
    showDzErr('');
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.hzfx')) {
      showDzErr('Please drop a .hzfx file.'); return;
    }
    if (file.size > 75 * 1024 * 1024) {
      showDzErr('File is larger than 75 MB beta upload limit.'); return;
    }
    try {
      const buf = await file.arrayBuffer();
      const zip = await window.JSZip.loadAsync(buf);
      const manifestEntry = zip.file('manifest.json');
      if (!manifestEntry) throw new Error('Missing manifest.json inside this .hzfx archive.');
      const manifest = JSON.parse(await manifestEntry.async('string'));

      let engine = 'custom_wasm';
      const graphEntry = zip.file('dsp_graph.json');
      if (graphEntry) {
        try { const g = JSON.parse(await graphEntry.async('string')); if (g.engine) engine = g.engine; } catch {}
      }

      let wasmOk = false;
      const wasmEntry = zip.file('dsp.wasm');
      if (wasmEntry) {
        const wb = await wasmEntry.async('uint8array');
        wasmOk = wb.length >= 4 && wb[0] === 0x00 && wb[1] === 0x61 && wb[2] === 0x73 && wb[3] === 0x6d;
      }

      let iconDataUrl = 'assets/icon.png', iconBase64 = null, iconBlob = null;
      const iconEntry = zip.file('ui/icon.png');
      if (iconEntry) {
        iconBase64 = await iconEntry.async('base64');
        iconBlob = await iconEntry.async('blob');
        iconDataUrl = 'data:image/png;base64,' + iconBase64;
      }

      parsed = {
        file, buf, manifest, engine, wasmOk, iconBase64, iconBlob, iconDataUrl,
        params: Array.isArray(manifest.parameters) ? manifest.parameters.length : 0,
        presets: Array.isArray(manifest.presets) ? manifest.presets.length : 0
      };

      document.getElementById('dzIcon').src = iconDataUrl;
      document.getElementById('dzFileTitle').textContent = file.name;
      document.getElementById('dzChecks').innerHTML = `
        <span>manifest.json ✓</span>
        <span>${wasmOk ? 'dsp.wasm \\0asm ✓' : 'no dsp.wasm'}</span>
        <span>${fmtSize(file.size)}</span>
        <span>${parsed.params} knobs</span>`;
      document.getElementById('upName').value = manifest.name || file.name.replace(/\.hzfx$/i, '');
      document.getElementById('upType').value = manifest.type === 'instrument' ? 'instrument' : 'effect';
      document.getElementById('upCat').value = manifest.category || (manifest.type === 'instrument' ? 'Instrument' : 'Effect');
      document.getElementById('upDesc').value = manifest.description || '';

      dz.style.display = 'none';
      dzPrev.classList.add('on');
      document.getElementById('upFormFields').style.display = 'block';
      pubBtn.disabled = false;
    } catch (err) {
      showDzErr('Invalid .hzfx archive: ' + (err.message || err));
    }
  }

  dz.addEventListener('click', () => fileIn.click());
  document.getElementById('dzChange').addEventListener('click', () => fileIn.click());
  fileIn.addEventListener('change', () => handleFile(fileIn.files[0]));
  dz.addEventListener('dragover', e => { e.preventDefault(); dz.classList.add('over'); });
  dz.addEventListener('dragleave', () => dz.classList.remove('over'));
  dz.addEventListener('drop', e => { e.preventDefault(); dz.classList.remove('over'); handleFile(e.dataTransfer.files[0]); });

  /* Whole-window drag & drop */
  let dragDepth = 0;
  window.addEventListener('dragenter', e => {
    if (!e.dataTransfer || ![...e.dataTransfer.types].includes('Files')) return;
    e.preventDefault(); dragDepth++; dragOverlay.classList.add('on');
  });
  window.addEventListener('dragover', e => e.preventDefault());
  window.addEventListener('dragleave', () => { dragDepth = Math.max(0, dragDepth - 1); if (!dragDepth) dragOverlay.classList.remove('on'); });
  window.addEventListener('drop', e => {
    e.preventDefault(); dragDepth = 0; dragOverlay.classList.remove('on');
    const f = e.dataTransfer.files[0];
    if (f) openDrop(f);
  });

  /* Publish to Firebase Storage + Firestore OR Beta local server */
  document.getElementById('dropForm').addEventListener('submit', async e => {
    e.preventDefault();
    if (UPLOADS_LOCKED) { dropModal.classList.add('on'); return; }
    if (!parsed) return;
    showDzErr(''); pubBtn.disabled = true; prog.classList.add('on'); progBar.style.width = '18%';
    const u = window.hertzAuth.getUser();
    const meta = {
      id: parsed.manifest.id || `community.${Date.now()}`,
      file: parsed.file.name,
      name: document.getElementById('upName').value.trim() || parsed.manifest.name,
      brand: parsed.manifest.brand || u.displayName || 'Creator',
      type: document.getElementById('upType').value,
      category: document.getElementById('upCat').value.trim() || 'Community',
      version: parsed.manifest.version || '1.0.0',
      description: document.getElementById('upDesc').value.trim(),
      engine: parsed.engine,
      params: parsed.params,
      presets: parsed.presets,
      sizeBytes: parsed.file.size,
      wasmOk: parsed.wasmOk,
      authorUid: u.uid,
      author: (window.hertzAuth.getProfile() && window.hertzAuth.getProfile().displayName) || u.displayName || u.email.split('@')[0],
      authorEmail: u.email,
      source: 'community',
      createdAt: Date.now()
    };

    try {
      const fb = await window.hertzAuth.getFirebase();
      if (fb) {
        const ref = fb.stMod.ref(fb.storage, `hzfx_uploads/${u.uid}/${Date.now()}_${parsed.file.name}`);
        const task = fb.stMod.uploadBytesResumable(ref, parsed.file);
        await new Promise((res, rej) => task.on('state_changed',
          s => progBar.style.width = Math.round((s.bytesTransferred / s.totalBytes) * 80 + 10) + '%',
          rej, res));
        const downloadUrl = await fb.stMod.getDownloadURL(ref);
        let iconUrl = 'assets/icon.png';
        if (parsed.iconBlob) {
          const iref = fb.stMod.ref(fb.storage, `hzfx_icons/${u.uid}/${Date.now()}.png`);
          await fb.stMod.uploadBytesResumable(iref, parsed.iconBlob);
          iconUrl = await fb.stMod.getDownloadURL(iref);
        }
        progBar.style.width = '95%';
        const entry = { ...meta, downloadUrl, icon: iconUrl, shot: null, verified: meta.wasmOk };
        await fb.fsMod.addDoc(fb.fsMod.collection(fb.db, 'hzfx_plugins'), entry);
        progBar.style.width = '100%';
        allItems.unshift(entry);
      } else {
        const bytes = new Uint8Array(parsed.buf);
        let bin = ''; for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
        progBar.style.width = '55%';
        const r = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...meta, fileBase64: btoa(bin), iconBase64: parsed.iconBase64 })
        });
        const data = await r.json();
        if (!r.ok) throw new Error(data.error || 'Upload failed');
        progBar.style.width = '100%';
        allItems.unshift(data);
      }
      render();
      setTimeout(() => { dropModal.classList.remove('on'); resetDrop(); }, 300);
    } catch (err) {
      showDzErr(err.message || 'Could not publish plugin.');
      pubBtn.disabled = false;
    }
  });

  if (window.hertzAuth) window.hertzAuth.onChange(() => { if (allItems.length) render(); });
  if (location.hash === '#drop') setTimeout(() => openDrop(), 400);
  loadAll();
})();
