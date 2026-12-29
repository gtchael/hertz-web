/* ==========================================================
   LES INDUSTRIES · HERTZ — Profile Studio Controller
   ========================================================== */
(function () {
  const gate = document.getElementById('profGate');
  const main = document.getElementById('profMain');
  if (!gate || !main) return;

  const qs = new URLSearchParams(location.search);
  const viewUid = qs.get('u'); // optional public profile view
  const esc = s => String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const fmtSize = b => b >= 1024 * 1024 ? (b / 1024 / 1024).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB';

  let catalog = [], myPlugins = [], curProfile = null, isOwner = false;

  document.getElementById('gateSignIn').onclick = () => window.hertzAuth.open(null, 'in');
  document.getElementById('gateSignUp').onclick = () => window.hertzAuth.open(null, 'up');

  /* Resize image to clean JPEG on canvas before upload */
  function resizeImg(file, maxW, maxH) {
    return new Promise((res, rej) => {
      const img = new Image(), url = URL.createObjectURL(file);
      img.onload = () => {
        const scale = Math.min(1, maxW / img.width, maxH / img.height);
        const w = Math.round(img.width * scale), h = Math.round(img.height * scale);
        const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
        cv.getContext('2d').drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        const dataUrl = cv.toDataURL('image/jpeg', 0.85);
        cv.toBlob(blob => res({ dataUrl, blob }), 'image/jpeg', 0.85);
      };
      img.onerror = rej;
      img.src = url;
    });
  }

  async function loadCatalog() {
    const base = Array.isArray(window.HERTZ_CATALOG) ? window.HERTZ_CATALOG : await fetch('data/marketplace.json').then(r => r.json()).catch(() => []);
    catalog = [...base];
    let comm = [];
    const fb = await window.hertzAuth.getFirebase();
    if (fb) {
      try {
        const snap = await Promise.race([
          fb.fsMod.getDocs(fb.fsMod.collection(fb.db, 'hzfx_plugins')),
          new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 4000))
        ]);
        comm = snap.docs.map(d => ({ docId: d.id, ...d.data() }));
      } catch {}
    } else if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
      comm = await fetch('/api/community').then(r => r.ok ? r.json() : []).catch(() => []);
    }
    catalog = [...comm, ...base];
  }

  function renderCards(el, list, kind) {
    const ownerTools = kind === 'plugins' && isOwner;
    if (!list.length) {
      el.innerHTML = kind === 'plugins'
        ? `<div style="grid-column:1/-1;text-align:center;padding:64px 20px;background:#15171b;border-radius:26px;color:#969ca6"><p style="font-size:20px;color:#fff;margin-bottom:8px">Community .hzfx uploads open upon release.</p>${isOwner ? `<p style="margin-bottom:22px">Plugin publishing is currently locked ahead of our official launch. Build locally with <b>hzpack</b> and join our Discord to be ready on Day 1.</p><a class="cta discord" href="https://discord.gg/qsxU8dGppy" target="_blank" rel="noopener">Join Creator Discord</a>` : ''}</div>`
        : `<div style="grid-column:1/-1;text-align:center;padding:64px 20px;background:#15171b;border-radius:26px;color:#969ca6"><p style="font-size:20px;color:#fff;margin-bottom:8px">Nothing saved yet.</p>${isOwner ? `<p style="margin-bottom:22px">Bookmark any instrument or effect in the Marketplace to keep it here.</p><a class="cta light" href="marketplace.html">Browse Marketplace</a>` : ''}</div>`;
      return;
    }
    el.innerHTML = list.map(it => `
      <article class="mcard">
        <div class="mhead">
          ${it.shot ? `<img class="bgshot" src="${esc(it.shot)}" alt="${esc(it.name)}"><img class="ic-mini" src="${esc(it.icon)}" alt="">` : `<img class="bigicon" src="${esc(it.icon)}" alt="${esc(it.name)}">`}
          <span class="badge-src ${it.source === 'official' ? 'off' : 'com'}">${it.source === 'official' ? 'Official HZ' : (it.source === 'community' ? 'Community' : '3rd-Party Test')}</span>
        </div>
        <div class="mbody">
          <div class="mtop">
            <div><h3>${esc(it.name)}</h3><div class="mby">by ${esc(it.author || it.brand)} · v${esc(it.version)}</div></div>
            <span class="mcat">${esc(it.category || it.type)}</span>
          </div>
          <p class="mdesc">${esc(it.description || 'Self-contained .hzfx plugin.')}</p>
          <div class="mspecs"><span>${it.params || 0} knobs</span><span>${it.presets || 0} presets</span><span style="margin-left:auto">${fmtSize(it.sizeBytes || 0)}</span></div>
          <div class="mfoot">
            <a class="dl-btn" href="${esc(it.downloadUrl)}" download="${esc(it.file)}">Download ↓</a>
            ${ownerTools
              ? `<div style="display:flex;gap:6px"><button class="det-btn" type="button" data-ep="${esc(it.docId || it.id)}">Edit</button><button class="det-btn" type="button" data-del="${esc(it.docId || it.id)}">Delete</button></div>`
              : (isOwner ? `<button class="det-btn" type="button" data-unsave="${esc(it.id)}">Remove</button>` : '')}
          </div>
        </div>
      </article>`).join('');
  }

  function paintProfile(p) {
    curProfile = p;
    const banner = document.getElementById('profBanner');
    banner.className = 'prof-banner ' + (p.bannerPreset || 'b-obsidian');
    const cimg = document.getElementById('profCoverImg');
    if (p.bannerURL) { cimg.src = p.bannerURL; cimg.style.display = 'block'; } else { cimg.style.display = 'none'; }

    const avImg = document.getElementById('profAvImg'), avInit = document.getElementById('profAvInit');
    if (p.photoURL) { avImg.src = p.photoURL; avImg.style.display = 'block'; avInit.style.display = 'none'; }
    else { avImg.style.display = 'none'; avInit.style.display = 'block'; avInit.textContent = (p.displayName || 'C')[0].toUpperCase(); }

    document.getElementById('profName').textContent = p.displayName || 'Creator';
    document.getElementById('profRoleChip').textContent = p.role || 'Producer';
    document.getElementById('profHandle').textContent = p.handle || '@creator';
    document.getElementById('profBio').textContent = p.bio || (isOwner ? 'Add a bio in Edit Profile so other Hertz producers know your sound.' : 'Hertz Beta creator.');

    const metas = [];
    if (p.location) metas.push(p.location);
    if (p.gear) metas.push(p.gear);
    if (p.prefs && p.prefs.showEmail && p.email) metas.push(p.email);
    document.getElementById('profMeta').innerHTML = metas.map(m => `<span>${esc(m)}</span>`).join('');

    const links = Object.entries(p.links || {}).filter(([, v]) => v && /^https?:\/\//i.test(v));
    const labels = { website: 'Website', youtube: 'YouTube', soundcloud: 'SoundCloud', instagram: 'Instagram', github: 'GitHub' };
    document.getElementById('profLinks').innerHTML = links.map(([k, v]) => `<a href="${esc(v)}" target="_blank" rel="noopener">${labels[k] || k} ↗</a>`).join('');

    /* Owner-only controls */
    document.getElementById('bannerEditBtn').style.display = isOwner ? 'inline-flex' : 'none';
    document.getElementById('profAvOv').style.display = isOwner ? 'grid' : 'none';
    document.getElementById('profActions').style.display = isOwner ? 'flex' : 'none';
    document.querySelectorAll('[data-owner-only]').forEach(el => el.style.display = isOwner ? '' : 'none');

    /* Stats */
    myPlugins = catalog.filter(x => x.source === 'community' && (x.authorUid === p.uid || (p.email && x.authorEmail === p.email)));
    const savedIds = new Set(p.saved || []);
    const savedList = catalog.filter(x => savedIds.has(x.id));
    document.getElementById('stPlugins').textContent = myPlugins.length;
    document.getElementById('stSaved').textContent = savedList.length;
    document.getElementById('stVerified').textContent = p.emailVerified ? 'Verified' : 'Beta';
    document.getElementById('stJoined').textContent = new Date(p.joinedAt || Date.now()).toLocaleDateString(undefined, { month: 'short', year: 'numeric' });

    renderCards(document.getElementById('myPluginsGrid'), myPlugins, 'plugins');
    renderCards(document.getElementById('savedPluginsGrid'), savedList, 'saved');

    if (isOwner) {
      document.getElementById('efName').value = p.displayName || '';
      document.getElementById('efHandle').value = p.handle || '';
      document.getElementById('efRole').value = p.role || 'Sound Designer & Producer';
      document.getElementById('efLoc').value = p.location || '';
      document.getElementById('efBio').value = p.bio || '';
      document.getElementById('efGear').value = p.gear || '';
      document.getElementById('efWeb').value = (p.links && p.links.website) || '';
      document.getElementById('efYt').value = (p.links && p.links.youtube) || '';
      document.getElementById('efSc').value = (p.links && p.links.soundcloud) || '';
      document.getElementById('efIg').value = (p.links && p.links.instagram) || '';
      document.getElementById('efGh').value = (p.links && p.links.github) || '';
      document.querySelectorAll('[data-bp]').forEach(b => b.classList.toggle('on', b.dataset.bp === (p.bannerPreset || 'b-obsidian')));

      document.getElementById('secEmail').textContent = p.email || '—';
      document.getElementById('secVerifyTxt').textContent = p.emailVerified ? 'Email verified ✓' : 'Not yet verified';
      document.getElementById('secVerifyBtn').style.display = p.emailVerified ? 'none' : 'inline-flex';
      document.querySelectorAll('[data-pref]').forEach(sw => sw.classList.toggle('on', !!(p.prefs && p.prefs[sw.dataset.pref])));
    }
  }

  /* Tab switching */
  const switchTab = name => {
    document.querySelectorAll('.ptab').forEach(t => t.classList.toggle('on', t.dataset.ptab === name));
    document.querySelectorAll('.ppane').forEach(p => p.classList.toggle('on', p.id === 'pane-' + name));
  };
  document.querySelectorAll('.ptab').forEach(t => t.addEventListener('click', () => switchTab(t.dataset.ptab)));
  document.getElementById('jumpEditBtn').addEventListener('click', () => switchTab('edit'));

  /* Avatar & Banner upload */
  document.getElementById('profAvBox').addEventListener('click', () => { if (isOwner) document.getElementById('avatarIn').click(); });
  document.getElementById('bannerEditBtn').addEventListener('click', () => { if (isOwner) document.getElementById('bannerIn').click(); });
  document.getElementById('avatarIn').addEventListener('change', async e => {
    const f = e.target.files[0]; if (!f) return;
    const { dataUrl, blob } = await resizeImg(f, 400, 400);
    await window.hertzAuth.uploadMedia('avatars', blob, dataUrl);
    window.hertzAuth.toast('Profile photo updated');
  });
  document.getElementById('bannerIn').addEventListener('change', async e => {
    const f = e.target.files[0]; if (!f) return;
    const { dataUrl, blob } = await resizeImg(f, 1600, 600);
    await window.hertzAuth.uploadMedia('banners', blob, dataUrl);
    window.hertzAuth.toast('Cover image updated');
  });
  document.getElementById('clearBannerBtn').addEventListener('click', async () => {
    await window.hertzAuth.saveProfile({ bannerURL: '' });
    window.hertzAuth.toast('Cover reset to preset');
  });

  /* Banner preset selector */
  document.querySelectorAll('[data-bp]').forEach(b => b.addEventListener('click', async () => {
    document.querySelectorAll('[data-bp]').forEach(x => x.classList.toggle('on', x === b));
    await window.hertzAuth.saveProfile({ bannerPreset: b.dataset.bp, bannerURL: '' });
  }));

  /* Save Edit Profile form */
  document.getElementById('editProfileForm').addEventListener('submit', async e => {
    e.preventDefault();
    let h = document.getElementById('efHandle').value.trim().replace(/^@+/, '').replace(/[^a-zA-Z0-9_.-]/g, '');
    await window.hertzAuth.saveProfile({
      displayName: document.getElementById('efName').value.trim(),
      handle: '@' + (h || 'creator'),
      role: document.getElementById('efRole').value,
      location: document.getElementById('efLoc').value.trim(),
      bio: document.getElementById('efBio').value.trim(),
      gear: document.getElementById('efGear').value.trim(),
      links: {
        website: document.getElementById('efWeb').value.trim(),
        youtube: document.getElementById('efYt').value.trim(),
        soundcloud: document.getElementById('efSc').value.trim(),
        instagram: document.getElementById('efIg').value.trim(),
        github: document.getElementById('efGh').value.trim()
      }
    });
    window.hertzAuth.toast('Profile saved');
  });

  /* Preferences switches */
  document.querySelectorAll('[data-pref]').forEach(sw => sw.addEventListener('click', async () => {
    const k = sw.dataset.pref;
    const next = !sw.classList.contains('on');
    sw.classList.toggle('on', next);
    await window.hertzAuth.saveProfile({ prefs: { [k]: next } });
    window.hertzAuth.toast('Preference updated');
  }));

  /* Security actions */
  document.getElementById('secVerifyBtn').addEventListener('click', () => window.hertzAuth.sendVerifyEmail().catch(e => window.hertzAuth.toast(e.message)));
  document.getElementById('secResetBtn').addEventListener('click', () => window.hertzAuth.sendResetEmail().catch(e => window.hertzAuth.toast(e.message)));
  document.getElementById('secSignOutBtn').addEventListener('click', () => window.hertzAuth.signOut());
  document.getElementById('passForm').addEventListener('submit', async e => {
    e.preventDefault();
    const p = document.getElementById('secNewPass').value;
    try { await window.hertzAuth.changePassword(p); document.getElementById('secNewPass').value = ''; }
    catch (err) { window.hertzAuth.toast(err.message); }
  });
  document.getElementById('exportDataBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ profile: curProfile, publishedPlugins: myPlugins }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'hertz-profile-export.json'; a.click();
  });
  document.getElementById('deleteAcctBtn').addEventListener('click', async () => {
    if (prompt('Type DELETE to permanently remove your Hertz Hub account:') !== 'DELETE') return;
    try { await window.hertzAuth.deleteAccount(); } catch (err) { window.hertzAuth.toast(err.message); }
  });

  /* Saved remove + My plugin edit/delete */
  document.getElementById('savedPluginsGrid').addEventListener('click', async e => {
    const btn = e.target.closest('[data-unsave]'); if (!btn) return;
    await window.hertzAuth.toggleSavePlugin(btn.dataset.unsave);
  });

  const epModal = document.getElementById('editPlugModal');
  epModal.querySelector('[data-close-ep]').onclick = () => epModal.classList.remove('on');
  epModal.addEventListener('click', e => { if (e.target === epModal) epModal.classList.remove('on'); });

  document.getElementById('myPluginsGrid').addEventListener('click', async e => {
    const editBtn = e.target.closest('[data-ep]');
    if (editBtn) {
      const it = myPlugins.find(x => (x.docId || x.id) === editBtn.dataset.ep); if (!it) return;
      document.getElementById('epId').value = it.docId || it.id;
      document.getElementById('epName').value = it.name || '';
      document.getElementById('epCat').value = it.category || '';
      document.getElementById('epDesc').value = it.description || '';
      epModal.classList.add('on');
      return;
    }
    const delBtn = e.target.closest('[data-del]');
    if (delBtn && confirm('Delete this .hzfx plugin from the Marketplace?')) {
      const id = delBtn.dataset.del;
      const fb = await window.hertzAuth.getFirebase();
      if (fb) await fb.fsMod.deleteDoc(fb.fsMod.doc(fb.db, 'hzfx_plugins', id));
      else await fetch('/api/community?id=' + encodeURIComponent(id), { method: 'DELETE' });
      await loadCatalog();
      paintProfile(curProfile);
      window.hertzAuth.toast('Plugin deleted');
    }
  });

  document.getElementById('editPlugForm').addEventListener('submit', async e => {
    e.preventDefault();
    const id = document.getElementById('epId').value;
    const patch = {
      name: document.getElementById('epName').value.trim(),
      category: document.getElementById('epCat').value.trim(),
      description: document.getElementById('epDesc').value.trim()
    };
    const fb = await window.hertzAuth.getFirebase();
    if (fb) await fb.fsMod.updateDoc(fb.fsMod.doc(fb.db, 'hzfx_plugins', id), patch);
    else await fetch('/api/community', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, ...patch }) });
    epModal.classList.remove('on');
    await loadCatalog();
    paintProfile(curProfile);
    window.hertzAuth.toast('Plugin listing updated');
  });

  /* React to auth state */
  window.hertzAuth.onChange(async (u, p) => {
    await loadCatalog();
    if (viewUid && (!u || viewUid !== u.uid)) {
      const pub = await window.hertzAuth.getPublicProfile(viewUid);
      isOwner = false;
      if (pub) { gate.style.display = 'none'; main.style.display = 'block'; paintProfile(pub); }
      else { gate.style.display = 'block'; main.style.display = 'none'; }
      return;
    }
    if (!u || !p) {
      gate.style.display = 'block'; main.style.display = 'none';
      return;
    }
    isOwner = true;
    gate.style.display = 'none'; main.style.display = 'block';
    paintProfile(p);
  });
})();
