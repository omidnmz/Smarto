// "Sign in to Gymet with your Modiret account" (server/sso.js). Gymet opens /sso/gymet?state=...;
// the person signs in here (login code by SMS, or phone and password), then is sent back to Gymet.
(() => {
  const $ = (s) => document.querySelector(s);
  const box = $('#box');
  const state = new URLSearchParams(location.search).get('state') || '';
  const fa = (s) => String(s).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MSG = {
    bad_phone: 'شماره موبایل درست نیست.', wait: 'کمی صبر کنید و دوباره بخواهید.', too_many: 'درخواست‌ها زیاد بود؛ کمی بعد دوباره امتحان کنید.',
    sms_failed: 'پیامک فرستاده نشد؛ دوباره امتحان کنید.', bad_code: 'کد ۵ رقمی را وارد کنید.', expired: 'کد منقضی شده؛ کد تازه بخواهید.',
    wrong_code: 'کد درست نیست.', no_account: 'با این شماره رمز ثبت نشده؛ با کد پیامکی وارد شوید.', wrong_password: 'رمز درست نیست.',
    locked: 'چند بار رمز اشتباه وارد شد؛ ۱۵ دقیقه دیگر امتحان کنید یا با کد پیامکی وارد شوید.', blocked: 'این حساب مسدود است.',
    sso_off: 'ورود به جیمت با حساب مدیرت هنوز روشن نشده است.', bad_state: 'این لینک ناقص است. از خود جیمت دوباره «ورود با حساب مدیرت» را بزنید.',
  };
  function toast(t) { const el = $('#toast'); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => { el.hidden = true; }, 3500); }
  async function call(method, url, body, pow) {
    const headers = { 'X-Smarto': '1', ...(body ? { 'Content-Type': 'application/json' } : {}), ...(pow ? { 'X-Pow': pow } : {}) };
    const res = await fetch(url, { method, headers, credentials: 'same-origin', body: body ? JSON.stringify(body) : undefined });
    const data = await res.json().catch(() => ({}));
    if (res.status === 428 && data.error === 'pow_required' && !pow && window.smartoPow) return call(method, url, body, await window.smartoPow(data.challenge, data.bits));
    if (!res.ok) throw Object.assign(new Error(MSG[data.error] || 'خطایی پیش آمد؛ دوباره امتحان کنید.'), { code: data.error });
    return data;
  }
  const head = `<div class="sso-head"><b>ورود به جیمت</b><span class="muted small">با حساب مدیرت</span></div>`;
  const latin = (s) => String(s || '').replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).trim();

  async function start() {
    if (!/^[\w-]{16,64}$/.test(state)) { box.innerHTML = head + `<p>${MSG.bad_state}</p>`; return; }
    const me = await call('GET', '/api/me').catch(() => ({}));
    if (me.id) return signedIn(me);
    phoneStep();
  }

  function signedIn(me) {
    box.innerHTML = head + `<p>شما با شماره <b dir="ltr">${esc(fa(me.phone))}</b> وارد مدیرت هستید. با همین حساب وارد جیمت شوید؟</p>
      <button class="btn big" id="go">ادامه به جیمت</button>
      <button class="lnk" id="other">ورود با حساب دیگر</button>`;
    $('#go').onclick = go;
    $('#other').onclick = async () => { await call('POST', '/api/auth/logout').catch(() => {}); phoneStep(); };
  }

  async function go() {
    const b = $('#go'); if (b) b.disabled = true;
    try {
      const r = await call('POST', '/api/sso/gymet', { state });
      location.replace(r.url);
    } catch (e) { if (b) b.disabled = false; toast(e.message); }
  }

  function phoneStep(phone = '') {
    box.innerHTML = head + `<form id="f" class="f sso-form">
      <label>شماره موبایل<input id="phone" inputmode="tel" autocomplete="tel" dir="ltr" placeholder="09121234567" value="${esc(phone)}" required></label>
      <button class="btn big">فرستادن کد پیامکی</button>
      <button type="button" class="lnk" id="pw">ورود با رمز</button></form>
      <p class="muted small">اگر حساب مدیرت ندارید، با همین کد پیامکی ساخته می‌شود.</p>`;
    $('#f').onsubmit = async (ev) => {
      ev.preventDefault();
      const p = latin($('#phone').value);
      try { await call('POST', '/api/auth/request', { phone: p }); codeStep(p); } catch (e) { toast(e.message); }
    };
    $('#pw').onclick = () => passwordStep(latin($('#phone').value));
  }

  function codeStep(phone) {
    box.innerHTML = head + `<form id="f" class="f sso-form"><p>کد ۵ رقمی که به <b dir="ltr">${esc(fa(phone))}</b> پیامک شد را وارد کنید.</p>
      <label>کد<input id="code" inputmode="numeric" autocomplete="one-time-code" dir="ltr" maxlength="5" required></label>
      <button class="btn big">ورود</button><button type="button" class="lnk" id="back">تغییر شماره</button></form>`;
    $('#code').focus();
    $('#back').onclick = () => phoneStep(phone);
    $('#f').onsubmit = async (ev) => {
      ev.preventDefault();
      try { await call('POST', '/api/auth/verify', { phone, code: latin($('#code').value) }); await go(); } catch (e) { toast(e.message); }
    };
  }

  function passwordStep(phone) {
    box.innerHTML = head + `<form id="f" class="f sso-form">
      <label>شماره موبایل<input id="phone" inputmode="tel" autocomplete="username" dir="ltr" value="${esc(phone)}" required></label>
      <label>رمز<input id="pass" type="password" autocomplete="current-password" dir="ltr" required></label>
      <button class="btn big">ورود</button><button type="button" class="lnk" id="code">ورود با کد پیامکی</button></form>`;
    $('#code').onclick = () => phoneStep(latin($('#phone').value));
    $('#f').onsubmit = async (ev) => {
      ev.preventDefault();
      try { await call('POST', '/api/auth/login', { phone: latin($('#phone').value), password: $('#pass').value }); await go(); } catch (e) { toast(e.message); }
    };
  }

  start();
})();
