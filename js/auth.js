/* ==========================================================
   LES INDUSTRIES · HERTZ — Firebase Auth + Editable Profile Store
   (Project: hertz-fb-ch · Beta Sandbox fallback when apiKey empty)
   ========================================================== */
(function () {
  const cfg = window.HERTZ_FIREBASE_CONFIG || {};
  const hasFB = !!(cfg.apiKey && cfg.projectId && cfg.appId);
  const KEY = 'hertz_beta_user_v1';
  const ACCTS = 'hertz_beta_accounts_v1';
  const PROFS = 'hertz_beta_profiles_v1';

  let fb = null, user = null, profile = null, pendingCb = null;
  const listeners = new Set();

  const defaultProfile = u => ({
    uid: u.uid,
    email: u.email || '',
    displayName: u.displayName || (u.email ? u.email.split('@')[0] : 'Creator'),
    handle: '@' + (u.displayName || (u.email ? u.email.split('@')[0] : 'creator')).toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 20),
    role: 'Sound Designer & Producer',
    bio: '',
    location: '',
    gear: 'Hertz DAW Beta',
    photoURL: u.photoURL || '',
    bannerPreset: 'b-obsidian',
    bannerURL: '',
    links: { website: '', youtube: '', soundcloud: '', instagram: '', github: '' },
    prefs: { betaAlerts: true, publicProfile: true, showEmail: false },
    saved: [],
    joinedAt: Date.now(),
    emailVerified: !!u.emailVerified
  });

  const notify = () => {
    listeners.forEach(fn => { try { fn(user, profile); } catch {} });
    updateNavBtn();
  };

  function updateNavBtn() {
    const btn = document.getElementById('navAuthBtn');
    const mBtn = document.getElementById('mAuthBtn');
    if (user) {
      const name = (profile && profile.displayName) || user.displayName || user.email || 'Creator';
      const first = name.split(' ')[0];
      const photo = (profile && profile.photoURL) || user.photoURL;
      const av = photo ? `<span class="av"><img src="${photo}" alt=""></span>` : `<span class="av">${first[0].toUpperCase()}</span>`;
      if (btn) btn.innerHTML = `${av}${first}`;
      if (mBtn) mBtn.textContent = `${first} · Profile`;
    } else {
      if (btn) btn.textContent = 'Sign in';
      if (mBtn) mBtn.textContent = 'Sign in / Sign up';
    }
  }

  /* Inject Toast + Auth Modal once */
  document.body.insertAdjacentHTML('beforeend', `
  <div class="toast" id="hzToast"></div>
  <div class="modal" id="authModal" aria-hidden="true">
    <div class="mbox">
      <button class="mclose" data-close-auth aria-label="Close">×</button>
      <div class="eyebrow" style="margin-bottom:14px">LES Industries · Hertz Account</div>
      <h3 id="authTitle">Welcome back</h3>
      <p class="sub" id="authSub">Sign in to edit your profile, save plugins, and drop your .hzfx files on Hertz Hub.</p>
      <div id="authSignedIn" style="display:none">
        <div class="dz-preview on" style="margin-bottom:20px">
          <div style="width:52px;height:52px;border-radius:16px;overflow:hidden;background:var(--metal);background-size:250%;color:var(--ink);font:800 22px var(--brand);display:grid;place-items:center;position:relative" id="authAvBig">S</div>
          <div style="min-width:0"><b id="authUserName" style="color:#fff;font-size:17px;display:block">Creator</b><div id="authUserEmail" style="font-size:13px;color:#969ca6"></div></div>
        </div>
        <a class="mbtn" href="profile.html">Open my profile</a>
        <a class="mbtn alt" href="marketplace.html#drop" style="opacity:.72">Add .hzfx · Opens at Release</a>
        <button class="mbtn alt" id="authSignOutBtn" type="button">Sign out</button>
      </div>
      <div id="authForms">
        <div class="tabs"><button type="button" class="on" data-amode="in">Sign in</button><button type="button" data-amode="up">Sign up</button></div>
        <div class="merr" id="authErr"></div>
        <form id="authForm">
          <div class="fld" id="authNameWrap" style="display:none"><label>Creator name</label><input id="authName" type="text" placeholder="Your artist or studio name" autocomplete="name"></div>
          <div class="fld"><label>Email</label><input id="authEmail" type="email" required placeholder="you@studio.com" autocomplete="email"></div>
          <div class="fld"><label>Password</label><input id="authPass" type="password" required minlength="6" placeholder="At least 6 characters" autocomplete="current-password"></div>
          <button class="mbtn" id="authSubmit" type="submit">Sign in</button>
        </form>
        <div style="text-align:right"><button type="button" class="forgot-link" id="authForgot">Forgot password?</button></div>
        <button class="mbtn alt" id="authGoogle" type="button" style="margin-top:12px">Continue with Google</button>
      </div>
    </div>
  </div>`);

  const toastEl = document.getElementById('hzToast');
  const toast = msg => {
    toastEl.textContent = msg; toastEl.classList.add('on');
    clearTimeout(toastEl._t); toastEl._t = setTimeout(() => toastEl.classList.remove('on'), 2600);
  };

  const modal = document.getElementById('authModal');
  const errBox = document.getElementById('authErr');
  let mode = 'in';

  const showErr = m => { errBox.textContent = m || ''; errBox.classList.toggle('on', !!m); };
  const setMode = m => {
    mode = m; showErr('');
    modal.querySelectorAll('[data-amode]').forEach(b => b.classList.toggle('on', b.dataset.amode === m));
    document.getElementById('authNameWrap').style.display = m === 'up' ? 'block' : 'none';
    document.getElementById('authForgot').style.display = m === 'in' ? 'inline-block' : 'none';
    document.getElementById('authTitle').textContent = m === 'up' ? 'Join the Hertz Beta' : 'Welcome back';
    document.getElementById('authSubmit').textContent = m === 'up' ? 'Create account' : 'Sign in';
  };
  modal.querySelectorAll('[data-amode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.amode)));

  const close = () => { modal.classList.remove('on'); showErr(''); };
  const open = (cb, startMode) => {
    pendingCb = typeof cb === 'function' ? cb : null;
    if (startMode) setMode(startMode);
    const signed = !!user;
    document.getElementById('authSignedIn').style.display = signed ? 'block' : 'none';
    document.getElementById('authForms').style.display = signed ? 'none' : 'block';
    if (signed) {
      const name = (profile && profile.displayName) || user.displayName || user.email.split('@')[0];
      const photo = (profile && profile.photoURL) || user.photoURL;
      document.getElementById('authTitle').textContent = 'Your creator account';
      document.getElementById('authSub').textContent = (profile && profile.handle) || user.email;
      document.getElementById('authUserName').textContent = name;
      document.getElementById('authUserEmail').textContent = user.email;
      document.getElementById('authAvBig').innerHTML = photo ? `<img src="${photo}" style="width:100%;height:100%;object-fit:cover">` : name[0].toUpperCase();
    } else {
      setMode(startMode || mode);
      document.getElementById('authSub').textContent = 'Sign in to edit your profile, save plugins, and drop your .hzfx files on Hertz Hub.';
    }
    modal.classList.add('on');
  };

  modal.querySelector('[data-close-auth]').addEventListener('click', close);
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('on')) close(); });

  /* Profile persistence (Firestore OR Beta local API + localStorage) */
  async function loadProfile(u) {
    if (!u) { profile = null; return null; }
    const base = defaultProfile(u);
    const f = await fbReady;
    if (f) {
      try {
        const ref = f.fsMod.doc(f.db, 'users', u.uid);
        const snap = await f.fsMod.getDoc(ref);
        if (snap.exists()) {
          const d = snap.data();
          profile = { ...base, ...d, links: { ...base.links, ...(d.links || {}) }, prefs: { ...base.prefs, ...(d.prefs || {}) }, emailVerified: !!u.emailVerified };
        } else {
          profile = base;
          await f.fsMod.setDoc(ref, profile, { merge: true });
        }
        return profile;
      } catch (e) { console.warn('Profile Firestore load fallback:', e); }
    }
    if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
      try {
        const r = await fetch(`/api/profile?uid=${encodeURIComponent(u.uid)}`);
        if (r.ok) {
          const d = await r.json();
          if (d && d.uid) {
            profile = { ...base, ...d, links: { ...base.links, ...(d.links || {}) }, prefs: { ...base.prefs, ...(d.prefs || {}) } };
            return profile;
          }
        }
      } catch {}
    }
    const all = JSON.parse(localStorage.getItem(PROFS) || '{}');
    const saved = all[u.uid] || {};
    profile = { ...base, ...saved, links: { ...base.links, ...(saved.links || {}) }, prefs: { ...base.prefs, ...(saved.prefs || {}) } };
    return profile;
  }

  async function saveProfile(patch) {
    if (!user) throw new Error('Sign in required.');
    const cur = profile || defaultProfile(user);
    const next = {
      ...cur,
      ...patch,
      links: { ...cur.links, ...(patch.links || {}) },
      prefs: { ...cur.prefs, ...(patch.prefs || {}) },
      uid: user.uid,
      email: user.email,
      updatedAt: Date.now()
    };
    const f = await fbReady;
    if (f) {
      await f.fsMod.setDoc(f.fsMod.doc(f.db, 'users', user.uid), next, { merge: true });
      if (f.auth.currentUser && (patch.displayName !== undefined || patch.photoURL !== undefined)) {
        await f.authMod.updateProfile(f.auth.currentUser, {
          displayName: next.displayName,
          photoURL: next.photoURL || null
        });
      }
    } else {
      if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
        try {
          await fetch('/api/profile', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(next) });
        } catch {}
      }
      const all = JSON.parse(localStorage.getItem(PROFS) || '{}');
      all[user.uid] = next;
      localStorage.setItem(PROFS, JSON.stringify(all));
      user = { ...user, displayName: next.displayName, photoURL: next.photoURL };
      localStorage.setItem(KEY, JSON.stringify(user));
    }
    profile = next;
    notify();
    return profile;
  }

  async function getPublicProfile(uid) {
    const f = await fbReady;
    if (f) {
      try {
        const snap = await f.fsMod.getDoc(f.fsMod.doc(f.db, 'users', uid));
        if (snap.exists()) return snap.data();
      } catch {}
    }
    try {
      const r = await fetch(`/api/profile?uid=${encodeURIComponent(uid)}`);
      if (r.ok) { const d = await r.json(); if (d && d.uid) return d; }
    } catch {}
    const all = JSON.parse(localStorage.getItem(PROFS) || '{}');
    return all[uid] || null;
  }

  async function toggleSavePlugin(pluginId) {
    if (!user) { open(() => toggleSavePlugin(pluginId), 'in'); return false; }
    const set = new Set((profile && profile.saved) || []);
    const adding = !set.has(pluginId);
    if (adding) set.add(pluginId); else set.delete(pluginId);
    await saveProfile({ saved: [...set] });
    toast(adding ? 'Saved to your profile' : 'Removed from saved');
    return adding;
  }

  async function uploadMedia(kind, blob, dataUrl) {
    if (!user) throw new Error('Sign in required.');
    const f = await fbReady;
    if (f && blob) {
      const ref = f.stMod.ref(f.storage, `${kind}/${user.uid}_${Date.now()}.jpg`);
      await f.stMod.uploadBytesResumable(ref, blob);
      const url = await f.stMod.getDownloadURL(ref);
      await saveProfile(kind === 'avatars' ? { photoURL: url } : { bannerURL: url });
      return url;
    }
    await saveProfile(kind === 'avatars' ? { photoURL: dataUrl } : { bannerURL: dataUrl });
    return dataUrl;
  }

  const finishAuth = async u => {
    user = u;
    await loadProfile(u);
    notify(); close();
    toast(`Signed in as ${profile.displayName}`);
    if (pendingCb) { const fn = pendingCb; pendingCb = null; fn(u, profile); }
  };

  /* Firebase dynamic loader */
  async function initFirebase() {
    if (!hasFB) {
      try {
        const saved = localStorage.getItem(KEY);
        if (saved) { user = JSON.parse(saved); await loadProfile(user); }
      } catch {}
      notify();
      return null;
    }
    try {
      const V = '10.14.1';
      const [appMod, authMod, fsMod, stMod] = await Promise.all([
        import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`),
        import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`),
        import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`),
        import(`https://www.gstatic.com/firebasejs/${V}/firebase-storage.js`)
      ]);
      const app = appMod.initializeApp(cfg);
      const auth = authMod.getAuth(app);
      const db = fsMod.getFirestore(app);
      const storage = stMod.getStorage(app);
      fb = { app, auth, db, storage, authMod, fsMod, stMod };
      authMod.onAuthStateChanged(auth, async u => {
        user = u ? { uid: u.uid, email: u.email, displayName: u.displayName || u.email.split('@')[0], photoURL: u.photoURL || '', emailVerified: !!u.emailVerified } : null;
        await loadProfile(user);
        notify();
      });
      return fb;
    } catch (e) {
      console.warn('Firebase init fallback:', e);
      try { const saved = localStorage.getItem(KEY); if (saved) { user = JSON.parse(saved); await loadProfile(user); } } catch {}
      notify();
      return null;
    }
  }
  const fbReady = initFirebase();

  document.getElementById('authForm').addEventListener('submit', async e => {
    e.preventDefault(); showErr('');
    const email = document.getElementById('authEmail').value.trim().toLowerCase();
    const pass = document.getElementById('authPass').value;
    const name = document.getElementById('authName').value.trim() || email.split('@')[0];
    const btn = document.getElementById('authSubmit');
    btn.disabled = true;
    try {
      const f = await fbReady;
      if (f) {
        if (mode === 'up') {
          const cred = await f.authMod.createUserWithEmailAndPassword(f.auth, email, pass);
          await f.authMod.updateProfile(cred.user, { displayName: name });
          await finishAuth({ uid: cred.user.uid, email, displayName: name, photoURL: '', emailVerified: false });
        } else {
          const cred = await f.authMod.signInWithEmailAndPassword(f.auth, email, pass);
          await finishAuth({ uid: cred.user.uid, email: cred.user.email, displayName: cred.user.displayName || email.split('@')[0], photoURL: cred.user.photoURL || '', emailVerified: !!cred.user.emailVerified });
        }
      } else {
        const accts = JSON.parse(localStorage.getItem(ACCTS) || '{}');
        if (mode === 'up') {
          if (accts[email]) throw new Error('An account with this email already exists. Try signing in.');
          accts[email] = { uid: 'beta_' + Date.now(), email, pass, displayName: name };
          localStorage.setItem(ACCTS, JSON.stringify(accts));
          const u = { uid: accts[email].uid, email, displayName: name };
          localStorage.setItem(KEY, JSON.stringify(u));
          await finishAuth(u);
        } else {
          const a = accts[email];
          if (!a) {
            accts[email] = { uid: 'beta_' + Date.now(), email, pass, displayName: name };
            localStorage.setItem(ACCTS, JSON.stringify(accts));
            const u = { uid: accts[email].uid, email, displayName: name };
            localStorage.setItem(KEY, JSON.stringify(u));
            await finishAuth(u);
          } else if (a.pass !== pass) {
            throw new Error('Incorrect password for this beta account.');
          } else {
            const u = { uid: a.uid, email: a.email, displayName: a.displayName };
            localStorage.setItem(KEY, JSON.stringify(u));
            await finishAuth(u);
          }
        }
      }
    } catch (err) { showErr(err.message || 'Authentication failed.'); }
    finally { btn.disabled = false; }
  });

  document.getElementById('authForgot').addEventListener('click', async () => {
    const email = document.getElementById('authEmail').value.trim().toLowerCase();
    if (!email) { showErr('Enter your email above first, then tap Forgot password.'); return; }
    try {
      await sendResetEmail(email);
      showErr('');
      toast('Password reset link sent to ' + email);
    } catch (err) { showErr(err.message || 'Could not send reset email.'); }
  });

  document.getElementById('authGoogle').addEventListener('click', async () => {
    showErr('');
    try {
      const f = await fbReady;
      if (f) {
        const provider = new f.authMod.GoogleAuthProvider();
        const cred = await f.authMod.signInWithPopup(f.auth, provider);
        await finishAuth({ uid: cred.user.uid, email: cred.user.email, displayName: cred.user.displayName || 'Creator', photoURL: cred.user.photoURL || '', emailVerified: !!cred.user.emailVerified });
      } else {
        const u = { uid: 'beta_google_creator', email: 'creator@lesindustries.beta', displayName: 'Beta Creator', emailVerified: true };
        localStorage.setItem(KEY, JSON.stringify(u));
        await finishAuth(u);
      }
    } catch (err) { showErr(err.message || 'Google sign-in failed.'); }
  });

  async function signOut() {
    const f = await fbReady;
    if (f) await f.authMod.signOut(f.auth);
    localStorage.removeItem(KEY);
    user = null; profile = null; notify(); close();
    toast('Signed out');
  }
  document.getElementById('authSignOutBtn').addEventListener('click', signOut);

  async function sendVerifyEmail() {
    const f = await fbReady;
    if (f && f.auth.currentUser) {
      await f.authMod.sendEmailVerification(f.auth.currentUser);
      toast('Verification email sent to ' + user.email);
      return;
    }
    await saveProfile({ emailVerified: true });
    toast('Email marked verified (Beta Sandbox)');
  }

  async function sendResetEmail(email) {
    const target = email || (user && user.email);
    const f = await fbReady;
    if (f) { await f.authMod.sendPasswordResetEmail(f.auth, target); return; }
    toast('Beta Sandbox: password reset ready for ' + target);
  }

  async function changePassword(newPass) {
    if (!newPass || newPass.length < 6) throw new Error('Password must be at least 6 characters.');
    const f = await fbReady;
    if (f && f.auth.currentUser) {
      await f.authMod.updatePassword(f.auth.currentUser, newPass);
      toast('Password updated');
      return;
    }
    const accts = JSON.parse(localStorage.getItem(ACCTS) || '{}');
    if (user && accts[user.email]) { accts[user.email].pass = newPass; localStorage.setItem(ACCTS, JSON.stringify(accts)); }
    toast('Password updated');
  }

  async function deleteAccount() {
    if (!user) return;
    const uid = user.uid, email = user.email;
    const f = await fbReady;
    if (f && f.auth.currentUser) {
      try { await f.fsMod.deleteDoc(f.fsMod.doc(f.db, 'users', uid)); } catch {}
      await f.authMod.deleteUser(f.auth.currentUser);
    } else {
      const accts = JSON.parse(localStorage.getItem(ACCTS) || '{}');
      delete accts[email]; localStorage.setItem(ACCTS, JSON.stringify(accts));
      const profs = JSON.parse(localStorage.getItem(PROFS) || '{}');
      delete profs[uid]; localStorage.setItem(PROFS, JSON.stringify(profs));
    }
    localStorage.removeItem(KEY);
    user = null; profile = null; notify();
    toast('Account deleted');
  }

  document.addEventListener('click', e => {
    if (e.target.closest('#navAuthBtn')) { e.preventDefault(); open(); }
    if (e.target.closest('#mAuthBtn')) {
      e.preventDefault(); document.body.classList.remove('menu-open');
      if (user) location.href = 'profile.html'; else open();
    }
  });

  window.hertzAuth = {
    getUser: () => user,
    getProfile: () => profile,
    getPublicProfile,
    saveProfile,
    toggleSavePlugin,
    isSaved: id => !!(profile && Array.isArray(profile.saved) && profile.saved.includes(id)),
    uploadMedia,
    sendVerifyEmail,
    sendResetEmail,
    changePassword,
    deleteAccount,
    signOut,
    open,
    toast,
    onChange: fn => { listeners.add(fn); fn(user, profile); },
    getFirebase: () => fbReady,
    hasFirebase: () => hasFB
  };
  updateNavBtn();
})();
