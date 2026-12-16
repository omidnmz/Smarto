// Small client for the Smarto server. It mirrors the collection/doc API the panel was written
// against: collection(path).onSnapshot/add and doc(path).update/set/delete.
(() => {
  const subs = new Map(); // collection path -> { listeners:Set, timer }
  const H = { 'Content-Type': 'application/json', 'X-Smarto': '1' };

  async function call(method, url, body) {
    const res = await fetch(url, { method, headers: H, credentials: 'same-origin', body: body ? JSON.stringify(body) : undefined });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const e = new Error(data.error || 'error');
      e.code = res.status === 403 ? 'permission_denied' : res.status === 401 ? 'login_required' : data.error || 'error';
      e.status = res.status; e.data = data;
      throw e;
    }
    return data;
  }

  // Each open collection keeps its docs in memory, with the server's cursor of the last read.
  // After the first read only what changed is fetched. A copy is kept on the device (per account)
  // so reopening the panel shows the data at once and downloads only the changes since.
  const FULL_EVERY = 6 * 3600000; // a full read now and then catches anything a change list cannot
  let uid = null;
  const cache = (() => {
    let dbp = null;
    const open = () => (dbp ||= new Promise((res) => {
      try {
        const r = indexedDB.open('smarto-cache', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('cols');
        r.onsuccess = () => res(r.result);
        r.onerror = () => res(null);
      } catch { res(null); }
    }));
    const tx = async (mode, fn) => {
      const d = await open();
      if (!d) return undefined;
      return new Promise((res) => {
        try {
          const t = d.transaction('cols', mode);
          const req = fn(t.objectStore('cols'));
          t.oncomplete = () => res(req && req.result);
          t.onerror = t.onabort = () => res(undefined);
        } catch { res(undefined); }
      });
    };
    return {
      get: (k) => tx('readonly', (st) => st.get(k)),
      put: (k, v) => tx('readwrite', (st) => st.put(v, k)),
      del: (k) => tx('readwrite', (st) => st.delete(k)),
      clear: () => tx('readwrite', (st) => st.clear()),
    };
  })();
  const key = (path) => uid + '|' + path;
  const MAX_CACHED = 50000;

  function emit(s) {
    const docs = [...s.docs].map(([id, data]) => ({ id, data: () => data }));
    s.listeners.forEach((l) => { try { l.cb({ docs }); } catch (e) { console.error(e); } });
  }
  async function load(path, s) {
    if (!uid) return;
    const c = await cache.get(key(path));
    if (!c || s.cursor || !Array.isArray(c.docs)) return;
    s.docs = new Map(c.docs);
    s.cursor = c.cursor;
    s.fullAt = c.fullAt || 0;
    if (s.listeners.size) emit(s);
  }
  async function refresh(path) {
    const s = subs.get(path);
    if (!s || !s.listeners.size) return;
    if (s.busy) { s.again = true; return; }
    s.busy = true;
    try {
      const full = !s.cursor || Date.now() - (s.fullAt || 0) > FULL_EVERY;
      const r = await call('GET', '/api/col?path=' + encodeURIComponent(path) + '&since=' + (full ? 0 : s.cursor));
      if (subs.get(path) !== s) return;
      if (r.full) {
        s.docs = new Map(r.docs.map((d) => [d.id, d.data]));
        s.fullAt = Date.now();
      } else {
        r.docs.forEach((d) => s.docs.set(d.id, d.data));
        (r.deleted || []).forEach((id) => s.docs.delete(id));
      }
      s.cursor = r.cursor;
      emit(s);
      if (uid && s.docs.size <= MAX_CACHED) cache.put(key(path), { cursor: s.cursor, fullAt: s.fullAt, docs: [...s.docs] });
    } catch (e) {
      // A collection this role may not open (salaries, costs) reads as empty.
      if (e.code === 'permission_denied') {
        s.docs = new Map();
        s.cursor = 0;
        if (uid) cache.del(key(path));
        emit(s);
        return;
      }
      s.listeners.forEach((l) => l.err && l.err(e));
    } finally {
      s.busy = false;
      if (s.again) { s.again = false; refresh(path); }
    }
  }
  const soon = (path) => {
    const s = subs.get(path);
    if (!s) return;
    clearTimeout(s.timer);
    s.timer = setTimeout(() => refresh(path), 120);
  };

  let es = null, wasDown = false;
  function stream() {
    if (es) es.close();
    es = new EventSource('/api/stream');
    es.onmessage = (ev) => { try { soon(JSON.parse(ev.data)); } catch {} };
    es.onerror = () => { wasDown = true; };
    es.onopen = () => { if (wasDown) { wasDown = false; subs.forEach((_, p) => soon(p)); } };
  }

  const db = {
    collection(path) {
      return {
        onSnapshot(cb, err) {
          let s = subs.get(path);
          const fresh = !s;
          if (!s) { s = { listeners: new Set(), timer: null, docs: new Map(), cursor: 0, fullAt: 0 }; subs.set(path, s); }
          const l = { cb, err };
          s.listeners.add(l);
          if (fresh) load(path, s).then(() => refresh(path));
          else if (s.cursor) { try { cb({ docs: [...s.docs].map(([id, data]) => ({ id, data: () => data })) }); } catch (e) { console.error(e); } }
          return () => { s.listeners.delete(l); if (!s.listeners.size) subs.delete(path); };
        },
        async add(data) { const r = await call('POST', '/api/col', { path, data }); soon(path); return { id: r.id }; },
      };
    },
    doc(path) {
      const parent = path.split('/').slice(0, -1).join('/');
      return {
        async update(data) { await call('PATCH', '/api/doc', { path, data }); soon(parent); },
        async set(data) { await call('PUT', '/api/doc', { path, data }); soon(parent); },
        async delete() { await call('DELETE', '/api/doc?path=' + encodeURIComponent(path)); soon(parent); },
      };
    },
  };

  window.smarto = {
    db,
    me: async () => {
      const u = await call('GET', '/api/me');
      if (u.id !== uid) { uid = u.id || null; subs.forEach((s) => { s.cursor = 0; }); }
      return u;
    },
    requestCode: (phone) => call('POST', '/api/auth/request', { phone }),
    verify: (phone, code) => call('POST', '/api/auth/verify', { phone, code }),
    signup: (phone, password) => call('POST', '/api/auth/signup', { phone, password }),
    login: (phone, password) => call('POST', '/api/auth/login', { phone, password }),
    setPassword: (current, next) => call('POST', '/api/auth/password', { current, next }),
    // Signing out also wipes this device's copy of the data, for shared phones and tills.
    logout: async () => { uid = null; await cache.clear(); return call('POST', '/api/auth/logout', {}); },
    sms: {
      status: (ws) => call('GET', '/api/sms/status?ws=' + encodeURIComponent(ws)),
      send: (body) => call('POST', '/api/sms', body),
    },
    admin: {
      overview: () => call('GET', '/api/admin/overview'),
      block: (id, blocked) => call('POST', '/api/admin/user', { id, blocked }),
      resetPassword: (id) => call('POST', '/api/admin/password', { id }),
    },
    // After signing in or out everything is read again in full, as the new account sees it.
    reconnect: () => { stream(); subs.forEach((s, p) => { s.cursor = 0; soon(p); }); },
    start: stream,
  };
})();
