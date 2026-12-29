// End-to-end checks of login and access rules against a real PostgreSQL.
// Run with TEST_DATABASE_URL pointing at an empty, throwaway database.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import pg from 'pg';
import crypto from 'node:crypto';
import { challenge, verify } from '../server/pow.js';
import * as totp from '../server/totp.js';

const DB = process.env.TEST_DATABASE_URL;
const PORT = 3999;
const BASE = `http://127.0.0.1:${PORT}`;
const ADMIN = '09120000001';
const SSO_SECRET = 'gymet-sso-test-secret-0123456789abcdef';
let srv;
let out = '';

before(async () => {
  if (!DB) return;
  const c = new pg.Client({ connectionString: DB });
  await c.connect();
  await c.query('drop table if exists sessions, otps, invites, users, docs, events, activity, counters, tombstones, history, admin_log, sms_optout, schema_migrations, sms_queue cascade');
  await c.end();
  srv = spawn(process.execPath, ['server/index.js'], {
    env: { ...process.env, DATABASE_URL: DB, PORT: String(PORT), ADMIN_PHONE: ADMIN, SESSION_SECRET: 'test', KAVENEGAR_API_KEY: '', KAVENEGAR_INBOUND_SECRET: 'inbound-test', LOGIN_IP_LIMIT: '1000', POW_BITS: '8', GYMET_SSO_SECRET: SSO_SECRET, GYMET_URL: 'https://gymet.test/app/' },
  });
  srv.stdout.on('data', (d) => { out += d; });
  srv.stderr.on('data', (d) => { out += d; });
  for (let i = 0; i < 50 && !out.includes('Server listening'); i++) await new Promise((r) => setTimeout(r, 100));
});
after(() => srv?.kill());

function solve(challenge, bits) {
  for (let n = 0; ; n++) {
    if (crypto.createHash('sha256').update(`${challenge}:${n}`).digest().readUInt32BE(0) < 2 ** (32 - bits)) return `${challenge}|${n}`;
  }
}

class Client {
  cookie = '';
  async call(method, url, body, { csrf = true, pow = '' } = {}) {
    const headers = { cookie: this.cookie };
    if (body) headers['content-type'] = 'application/json';
    if (csrf) headers['x-smarto'] = '1';
    if (pow) headers['x-pow'] = pow;
    const r = await fetch(BASE + url, { method, headers, body: body ? JSON.stringify(body) : undefined });
    const set = r.headers.get('set-cookie');
    if (set) this.cookie = set.split(';')[0];
    const out = { status: r.status, body: await r.json().catch(() => null) };
    // Like the page: solve the server's puzzle and send again.
    if (r.status === 428 && out.body?.error === 'pow_required' && !pow) return this.call(method, url, body, { csrf, pow: solve(out.body.challenge, out.body.bits) });
    return out;
  }
  get = (path) => this.call('GET', '/api/col?path=' + encodeURIComponent(path));
  add = (path, data) => this.call('POST', '/api/col', { path, data });
  patch = (path, data) => this.call('PATCH', '/api/doc', { path, data });
  async login(phone) {
    const codes = () => [...out.matchAll(new RegExp(`login code for ${phone}: (\\d{5})`, 'g'))];
    const before = codes().length;
    const r = await this.call('POST', '/api/auth/request', { phone });
    assert.equal(r.status, 200);
    // The server logs the code on its own stdout, which can reach us a moment after the HTTP reply.
    for (let i = 0; i < 50 && codes().length <= before; i++) await new Promise((res) => setTimeout(res, 50));
    const m = codes().pop();
    const v = await this.call('POST', '/api/auth/verify', { phone, code: m[1] });
    assert.equal(v.status, 200);
    return v.body;
  }
}
// One admin session shared by the tests, since the admin phone may only ask for a few codes per window.
let adminC;
const adminClient = () => (adminC ||= (async () => { const c = new Client(); await c.login(ADMIN); return c; })());

test('access rules', { skip: !DB && 'TEST_DATABASE_URL not set' }, async (t) => {
  const anon = new Client();
  const owner = new Client();
  const staff = new Client();
  const stranger = new Client();
  const admin = new Client();

  await t.test('visitors see only the samples, read-only', async () => {
    const ws = await anon.get('workspaces');
    assert.equal(ws.body.docs.length, 13);
    assert.ok(ws.body.docs.every((w) => w.data.example));
    assert.equal((await anon.get('workspaces/salon1/appointments')).status, 200);
    assert.equal((await anon.add('workspaces/salon1/tasks', { title: 'x' })).status, 401);
    assert.equal((await anon.get('requests')).status, 403);
  });

  await t.test('writes without the page header are refused', async () => {
    const r = await anon.call('POST', '/api/auth/request', { phone: '09121111111' }, { csrf: false });
    assert.equal(r.status, 403);
  });

  await t.test('a wrong code is refused', async () => {
    const c = new Client();
    await c.call('POST', '/api/auth/request', { phone: '09125555555' });
    const r = await c.call('POST', '/api/auth/verify', { phone: '09125555555', code: '00000' });
    assert.equal(r.status, 400);
  });

  let wsId;
  await t.test('an owner creates a business and invites staff by phone', async () => {
    const me = await owner.login('09121111111');
    assert.equal(me.isAdmin, false);
    const w = await owner.add('workspaces', { name: 'فروشگاه من', type: 'store', example: true, ownerUid: 'someone' });
    assert.equal(w.status, 200);
    wsId = w.body.id;
    const list = (await owner.get('workspaces')).body.docs;
    const mine = list.find((x) => x.id === wsId);
    assert.equal(mine.data.ownerUid, me.id);
    assert.equal(mine.data.example, undefined);
    assert.equal(mine.data._access, 'owner');
    assert.equal((await owner.add(`workspaces/${wsId}/people`, { name: 'فروشنده', role: 'team', phone: '۰۹۱۲۲۲۲۲۲۲۲' })).status, 200);
    assert.equal((await owner.add(`workspaces/${wsId}/salaries`, { amount: 1 })).status, 200);
    assert.equal((await owner.add('workspaces/salon1/tasks', { title: 'x' })).status, 403);
  });

  await t.test('invited staff log in and see only what their role allows', async () => {
    await staff.login('09122222222');
    const w = (await staff.get('workspaces')).body.docs.find((x) => x.id === wsId);
    assert.equal(w?.data._access, 'member');
    assert.equal((await staff.get(`workspaces/${wsId}/tasks`)).status, 200);
    assert.equal((await staff.add(`workspaces/${wsId}/tasks`, { title: 'کار' })).status, 200);
    assert.equal((await staff.get(`workspaces/${wsId}/salaries`)).status, 403);
    assert.equal((await staff.get(`workspaces/${wsId}/costs`)).status, 403);
    assert.equal((await staff.add(`workspaces/${wsId}/people`, { name: 'x', role: 'owner' })).status, 403);
    assert.equal((await staff.patch(`workspaces/${wsId}`, { name: 'hacked' })).status, 403);
  });

  await t.test('strangers cannot see or join a business', async () => {
    await stranger.login('09123333333');
    assert.ok(!(await stranger.get('workspaces')).body.docs.some((x) => x.id === wsId));
    assert.equal((await stranger.get(`workspaces/${wsId}/tasks`)).status, 403);
    assert.equal((await stranger.add(`workspaces/${wsId}/people`, { name: 'me', role: 'owner' })).status, 403);
    assert.equal((await stranger.call('DELETE', `/api/doc?path=workspaces/${wsId}`)).status, 403);
  });

  await t.test('needs forms wait for the admin', async () => {
    const r = await stranger.add('requests', { job: 'آتلیه', status: 'تایید شد', uid: 'x' });
    assert.equal(r.status, 200);
    const mine = (await stranger.get('requests')).body.docs;
    assert.equal(mine.length, 1);
    assert.equal(mine[0].data.status, 'در انتظار بررسی');
    assert.equal(mine[0].data.userPhone, '09123333333');
    assert.equal((await owner.get('requests')).body.docs.length, 0);
    assert.equal((await stranger.patch(`requests/${r.body.id}`, { status: 'تایید شد' })).status, 403);
    assert.equal((await stranger.add('jobtypes', { name: 'x' })).status, 403);

    const me = await admin.login(ADMIN);
    assert.equal(me.isAdmin, true);
    assert.equal((await admin.get('requests')).body.docs.length, 1);
    assert.equal((await admin.add('jobtypes', { name: 'آتلیه' })).status, 200);
    assert.equal((await admin.patch(`requests/${r.body.id}`, { status: 'تایید شد' })).status, 200);
    assert.ok((await admin.get('workspaces')).body.docs.some((x) => x.id === wsId));
  });

  await t.test('owners can delete their business', async () => {
    assert.equal((await owner.call('DELETE', `/api/doc?path=workspaces/${wsId}`)).status, 200);
    assert.equal((await staff.get(`workspaces/${wsId}/tasks`)).status, 403);
  });
});

test('cost control for café and restaurant plans', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  const cashier = new Client();
  const admin = await adminClient();
  await owner.login('09124444441');
  const get = async (c, path) => (await c.get(path)).body.docs;
  const doc = async (c, col, id) => (await get(c, col)).find((x) => x.id === id).data;

  // Owners cannot pick their own plan; cost control stays closed on the basic plan.
  const w = await owner.add('workspaces', { name: 'کافه من', type: 'cafe', plan: 'vip' });
  const ws = `workspaces/${w.body.id}`;
  assert.equal((await doc(owner, 'workspaces', w.body.id)).plan, undefined);
  assert.equal((await owner.patch(ws, { plan: 'pro' })).status, 200);
  assert.equal((await doc(owner, 'workspaces', w.body.id)).plan, undefined);
  assert.equal((await owner.get(`${ws}/purchases`)).status, 403);
  assert.equal((await owner.get(`${ws}/purchases`)).body.error, 'plan_required');

  const milk = (await owner.add(`${ws}/inventory`, { name: 'شیر', unit: 'لیتر', stock: 10, min: 2, cost: 40000 })).body.id;
  const latte = (await owner.add(`${ws}/menu`, { name: 'لاته', price: 150000, recipe: [{ iid: milk, qty: 0.2 }] })).body.id;
  // On the basic plan sales do not touch stock.
  const o0 = await owner.add(`${ws}/forders`, { items: [{ mid: latte, qty: 1, price: 150000 }], status: 'ثبت‌شده' });
  assert.equal((await doc(owner, `${ws}/inventory`, milk)).stock, 10);
  assert.equal((await doc(owner, `${ws}/forders`, o0.body.id)).stockOut, undefined);

  assert.equal((await admin.patch(ws, { plan: 'pro' })).status, 200);
  assert.equal((await doc(owner, 'workspaces', w.body.id)).plan, 'pro');
  // Recipes are a Pro feature: the one sent on the basic plan was not kept, so it is set now.
  assert.equal((await doc(owner, `${ws}/menu`, latte)).recipe, undefined);
  assert.equal((await owner.patch(`${ws}/menu/${latte}`, { recipe: [{ iid: milk, qty: 0.2 }] })).status, 200);

  // A purchase raises stock and moves the unit cost to the weighted average.
  const buy = await owner.add(`${ws}/purchases`, { iid: milk, qty: 10, total: 600000, date: '2026-11-01' });
  assert.equal(buy.status, 200);
  let m = await doc(owner, `${ws}/inventory`, milk);
  assert.equal(m.stock, 20);
  assert.equal(m.cost, 50000);
  assert.equal((await owner.add(`${ws}/purchases`, { iid: 'nope', qty: 1, total: 1 })).status, 400);
  assert.equal((await owner.patch(`${ws}/purchases/${buy.body.id}`, { qty: 100 })).status, 403);

  // Each sale takes its recipe out of stock; clients cannot write stockOut themselves.
  const o1 = await owner.add(`${ws}/forders`, { items: [{ mid: latte, qty: 3, price: 150000 }], status: 'ثبت‌شده', stockOut: { [milk]: -100 } });
  assert.deepEqual((await doc(owner, `${ws}/forders`, o1.body.id)).stockOut, { [milk]: 0.6 });
  assert.equal((await doc(owner, `${ws}/inventory`, milk)).stock, 19.4);
  assert.equal((await owner.patch(`${ws}/forders/${o1.body.id}`, { stockOut: { [milk]: 50 } })).status, 200);
  assert.deepEqual((await doc(owner, `${ws}/forders`, o1.body.id)).stockOut, { [milk]: 0.6 });

  // Cancelling or deleting an order gives the ingredients back, once.
  assert.equal((await owner.patch(`${ws}/forders/${o1.body.id}`, { status: 'لغو' })).status, 200);
  assert.equal((await doc(owner, `${ws}/inventory`, milk)).stock, 20);
  assert.equal((await owner.call('DELETE', `/api/doc?path=${ws}/forders/${o1.body.id}`)).status, 200);
  assert.equal((await doc(owner, `${ws}/inventory`, milk)).stock, 20);
  const o2 = await owner.add(`${ws}/forders`, { items: [{ mid: latte, qty: 1, price: 150000 }], status: 'ثبت‌شده' });
  assert.equal((await doc(owner, `${ws}/inventory`, milk)).stock, 19.8);
  await owner.call('DELETE', `/api/doc?path=${ws}/forders/${o2.body.id}`);
  assert.equal((await doc(owner, `${ws}/inventory`, milk)).stock, 20);

  // Deleting a purchase takes its quantity back out of stock.
  assert.equal((await owner.call('DELETE', `/api/doc?path=${ws}/purchases/${buy.body.id}`)).status, 200);
  assert.equal((await doc(owner, `${ws}/inventory`, milk)).stock, 10);

  // A cashier sells (and moves stock) but does not see purchase prices.
  await owner.add(`${ws}/people`, { name: 'صندوقدار', role: 'cashier', phone: '09124444442' });
  await cashier.login('09124444442');
  assert.equal((await cashier.get(`${ws}/purchases`)).status, 403);
  assert.equal((await cashier.add(`${ws}/forders`, { items: [{ mid: latte, qty: 1, price: 150000 }] })).status, 200);
  assert.equal((await doc(owner, `${ws}/inventory`, milk)).stock, 9.8);

  // The café and restaurant samples show the feature.
  const anon = new Client();
  assert.ok((await get(anon, 'workspaces/cafe1/purchases')).length > 0);
  assert.ok((await get(anon, 'workspaces/rest1/menu')).some((x) => x.data.recipe?.length));
});

test('salon supplies follow appointments on paid plans', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  const admin = await adminClient();
  await owner.login('09125555551');
  const doc = async (col, id) => (await owner.get(col)).body.docs.find((x) => x.id === id).data;
  const w = await owner.add('workspaces', { name: 'سالن من', type: 'salon' });
  const ws = `workspaces/${w.body.id}`;
  const dye = (await owner.add(`${ws}/inventory`, { name: 'رنگ', unit: 'کیلو', stock: 1, cost: 4000000 })).body.id;
  const color = (await owner.add(`${ws}/services`, { name: 'رنگ مو', price: 2500000, recipe: [{ iid: dye, qty: 0.06 }] })).body.id;
  const stock = async () => (await doc(`${ws}/inventory`, dye)).stock;

  // Basic plan: marking an appointment done does not touch stock.
  const a0 = (await owner.add(`${ws}/appointments`, { serviceId: color, status: 'رزرو' })).body.id;
  await owner.patch(`${ws}/appointments/${a0}`, { status: 'انجام‌شده' });
  assert.equal(await stock(), 1);

  await admin.patch(ws, { plan: 'vip' });
  // Recipes are a Pro feature: the one sent on the basic plan was not kept, so it is set now.
  await owner.patch(`${ws}/services/${color}`, { recipe: [{ iid: dye, qty: 0.06 }] });
  const a1 = (await owner.add(`${ws}/appointments`, { serviceId: color, status: 'رزرو' })).body.id;
  assert.equal(await stock(), 1);
  await owner.patch(`${ws}/appointments/${a1}`, { status: 'انجام‌شده' });
  assert.equal(await stock(), 0.94);
  await owner.patch(`${ws}/appointments/${a1}`, { status: 'انجام‌شده', paid: true });
  assert.equal(await stock(), 0.94);
  await owner.patch(`${ws}/appointments/${a1}`, { status: 'لغو' });
  assert.equal(await stock(), 1);
  await owner.patch(`${ws}/appointments/${a1}`, { status: 'انجام‌شده' });
  assert.equal(await stock(), 0.94);
  await owner.call('DELETE', `/api/doc?path=${ws}/appointments/${a1}`);
  assert.equal(await stock(), 1);
  // An appointment added as already done takes its supplies too.
  await owner.add(`${ws}/appointments`, { serviceId: color, status: 'انجام‌شده' });
  assert.equal(await stock(), 0.94);
  assert.equal((await owner.get(`${ws}/purchases`)).status, 200);
});

test('the platform admin manages accounts', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const user = new Client();
  const admin = await adminClient();
  const me = await user.login('09126666661');
  await user.add('workspaces', { name: 'مغازه', type: 'retail' });
  assert.equal((await user.call('GET', '/api/admin/overview')).status, 403);
  const o = (await admin.call('GET', '/api/admin/overview')).body;
  const u = o.users.find((x) => x.id === me.id);
  assert.equal(u.phone, '09126666661');
  assert.ok(u.lastLogin > 0);
  assert.ok(o.workspaces.some((w) => w.ownerPhone === '09126666661' && w.plan === 'basic'));
  assert.equal((await admin.call('POST', '/api/admin/user', { id: o.users.find((x) => x.admin).id, blocked: true })).status, 400);

  // Blocking signs the account out and refuses new logins; unblocking lets it back in.
  assert.equal((await admin.call('POST', '/api/admin/user', { id: me.id, blocked: true })).status, 200);
  assert.equal((await user.call('GET', '/api/me')).body.id, null);
  const codes = () => [...out.matchAll(/login code for 09126666661: (\d{5})/g)];
  const before = codes().length;
  // The earlier code was sent under a minute ago, so wait out the resend limit by clearing it.
  const c = new pg.Client({ connectionString: DB });
  await c.connect();
  await c.query('delete from otps');
  await c.end();
  await user.call('POST', '/api/auth/request', { phone: '09126666661' });
  for (let i = 0; i < 50 && codes().length <= before; i++) await new Promise((r) => setTimeout(r, 50));
  const code = codes().pop()[1];
  assert.equal((await user.call('POST', '/api/auth/verify', { phone: '09126666661', code })).status, 403);
  assert.equal((await admin.call('POST', '/api/admin/user', { id: me.id, blocked: false })).status, 200);
});

test('customer club SMS', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  const admin = await adminClient();
  await owner.login('09127777771');
  const w = await owner.add('workspaces', { name: 'کافه باشگاه', type: 'cafe' });
  const ws = `workspaces/${w.body.id}`;
  assert.equal((await owner.add(`${ws}/members`, { name: 'سارا', phone: '09121112222' })).status, 200);
  const send = (body) => owner.call('POST', '/api/sms', { ws: w.body.id, text: '{نام} عزیز سلام', to: [{ phone: '09121112222', name: 'سارا' }], ...body });
  assert.equal((await send()).body.error, 'plan_required');
  await admin.patch(ws, { plan: 'pro', smsQuota: 2 });
  const r = await send({ kind: 'promo', to: [{ phone: '۰۹۱۲۱۱۱۲۲۲۲' }, { phone: '09121112222' }, { phone: 'bad' }] });
  assert.equal(r.status, 200);
  assert.equal(r.body.status, 'آزمایشی');
  assert.equal(r.body.count, 1);
  const log = (await owner.get(`${ws}/smslog`)).body.docs;
  assert.equal(log.length, 1);
  assert.match(log[0].data.text, /لغو۱۱$/);
  assert.equal((await owner.add(`${ws}/smslog`, { count: -100 })).status, 403);
  assert.equal((await send({ to: [{ phone: '09121113333' }, { phone: '09121114444' }] })).body.error, 'quota');
  assert.deepEqual((await owner.call('GET', `/api/sms/status?ws=${w.body.id}`)).body, { quota: 2, used: 1, live: false });
});

const join2 = (code, phone) => new Client().call('POST', '/api/auth/signup', { phone, password: '123456', code });
test('phone and password accounts', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const a = new Client();
  const b = new Client();
  const admin = await adminClient();
  const ph = '09123334444';
  assert.equal((await a.call('POST', '/api/auth/login', { phone: ph, password: '123456' })).body.error, 'no_account');
  assert.equal((await a.call('POST', '/api/auth/signup', { phone: ph, password: '123' })).body.error, 'weak_password');
  // A new account needs an invite code.
  assert.equal((await a.call('POST', '/api/auth/signup', { phone: ph, password: '123456' })).body.error, 'invite_required');
  assert.equal((await a.call('POST', '/api/auth/signup', { phone: ph, password: '123456', code: '1234567890' })).body.error, 'bad_invite');
  const inv = await admin.call('POST', '/api/admin/invites', { note: 'کافه تست' });
  assert.match(inv.body.code, /^\d{10}$/);
  // Persian digits are the same password as Latin digits, and the code may be typed in Persian with a dash.
  const fa = (x) => x.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
  const s = await a.call('POST', '/api/auth/signup', { phone: '۰۹۱۲۳۳۳۴۴۴۴', password: '۱۲۳۴۵۶', code: fa(inv.body.code.slice(0, 5)) + '-' + fa(inv.body.code.slice(5)) });
  assert.equal(s.status, 200);
  assert.equal((await a.call('GET', '/api/me')).body.hasPassword, true);
  assert.equal((await b.call('POST', '/api/auth/signup', { phone: ph, password: 'another1', code: inv.body.code })).body.error, 'exists');
  // A code works once.
  assert.equal((await b.call('POST', '/api/auth/signup', { phone: '09123334445', password: 'another1', code: inv.body.code })).body.error, 'bad_invite');
  const list = (await admin.call('GET', '/api/admin/invites')).body.invites;
  const used = list.find((x) => x.id === inv.body.id);
  assert.deepEqual(used.phones, [ph]);
  assert.equal(used.shared, false);
  assert.equal(used.note, 'کافه تست');
  assert.equal((await a.call('POST', '/api/admin/invites', {})).status, 403);

  // A shared code lets several people sign up, up to its cap, until it is revoked.
  const sh = (await admin.call('POST', '/api/admin/invites', { shared: true, maxUses: 2, days: 30, note: 'پایلوت' })).body;
  assert.equal(sh.shared, true);
  const join = (phone) => new Client().call('POST', '/api/auth/signup', { phone, password: '123456', code: sh.code });
  assert.equal((await join('09123334451')).status, 200);
  assert.equal((await join('09123334452')).status, 200);
  assert.equal((await join('09123334453')).body.error, 'bad_invite');
  const row = (await admin.call('GET', '/api/admin/invites')).body.invites.find((x) => x.id === sh.id);
  assert.equal(row.uses, 2);
  assert.deepEqual(row.phones, ['09123334451', '09123334452']);
  const open = (await admin.call('POST', '/api/admin/invites', { shared: true })).body;
  assert.equal(open.maxUses, null);
  assert.equal((await join2(open.code, '09123334454')).status, 200);
  assert.equal((await admin.call('DELETE', `/api/admin/invites?id=${open.id}`)).status, 200);
  assert.equal((await join2(open.code, '09123334455')).body.error, 'bad_invite');
  // A shared signup code cannot be used to join a team.
  assert.equal((await a.call('POST', '/api/invite/accept', { code: sh.code })).body.error, 'bad_invite');
  assert.equal((await a.call('GET', '/api/admin/invites')).status, 403);
  assert.equal((await b.call('POST', '/api/auth/login', { phone: ph, password: 'nope12' })).body.error, 'wrong_password');
  assert.equal((await b.call('POST', '/api/auth/login', { phone: ph, password: '123456' })).status, 200);
  assert.equal((await b.call('GET', '/api/me')).body.id, s.body.id);

  // Changing the password needs the current one and signs out other devices.
  assert.equal((await a.call('POST', '/api/auth/password', { current: 'bad', next: 'newpass1' })).body.error, 'wrong_password');
  assert.equal((await a.call('POST', '/api/auth/password', { current: '123456', next: 'newpass1' })).status, 200);
  assert.equal((await a.call('GET', '/api/me')).body.id, s.body.id);
  assert.equal((await b.call('GET', '/api/me')).body.id, null);

  // The admin phone cannot be claimed with a password.
  assert.equal((await b.call('POST', '/api/auth/signup', { phone: ADMIN, password: '123456' })).body.error, 'admin_use_code');

  // A forgotten password: the admin makes a one-time password.
  const r = await admin.call('POST', '/api/admin/password', { id: s.body.id });
  assert.match(r.body.password, /^\d{6}$/);
  assert.equal((await a.call('GET', '/api/me')).body.id, null);
  assert.equal((await b.call('POST', '/api/auth/login', { phone: ph, password: 'newpass1' })).body.error, 'wrong_password');
  assert.equal((await b.call('POST', '/api/auth/login', { phone: ph, password: r.body.password })).status, 200);
  assert.equal((await b.call('POST', '/api/admin/password', { id: s.body.id })).status, 403);

  // Too many wrong passwords lock the account for a while.
  for (let i = 0; i < 8; i++) await a.call('POST', '/api/auth/login', { phone: ph, password: 'wrong' + i });
  assert.equal((await a.call('POST', '/api/auth/login', { phone: ph, password: r.body.password })).body.error, 'locked');
});

test('monthly subscription: one free month, then read-only until renewed', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  const admin = await adminClient();
  await owner.login('09128888881');
  const w = await owner.add('workspaces', { name: 'فروشگاه اشتراک', type: 'retail' });
  const ws = `workspaces/${w.body.id}`;
  const row = async () => (await admin.call('GET', '/api/admin/overview')).body.workspaces.find((x) => x.id === w.body.id);
  // A new panel gets a 30-day trial.
  const until = (await row()).paidUntil;
  assert.match(until, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(until > new Date().toISOString().slice(0, 10));
  // The owner cannot extend their own subscription.
  await owner.patch(ws, { paidUntil: '2099-01-01' });
  assert.equal((await row()).paidUntil, until);
  assert.equal((await owner.add(`${ws}/products`, { name: 'الف' })).status, 200);

  // Once it ends, writes are refused but the data stays readable.
  await admin.patch(ws, { paidUntil: '2020-01-01' });
  const r = await owner.add(`${ws}/products`, { name: 'ب' });
  assert.equal(r.status, 402);
  assert.equal(r.body.error, 'subscription_expired');
  assert.equal((await owner.get(`${ws}/products`)).body.docs.length, 1);

  // Renewing by the admin opens it again.
  await admin.patch(ws, { paidUntil: '2099-01-01' });
  assert.equal((await owner.add(`${ws}/products`, { name: 'ب' })).status, 200);
});

test('the free month cannot be stretched by the owner', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  const admin = await adminClient();
  await owner.login('09128888891');
  const today = new Date().toISOString().slice(0, 10);
  const row = async (id) => (await admin.call('GET', '/api/admin/overview')).body.workspaces.find((x) => x.id === id);
  // A made-up creation date is ignored on create and on update.
  const w = await owner.add('workspaces', { name: 'کافه آینده', type: 'cafe', createdAt: Date.parse('2099-01-01') });
  const first = await row(w.body.id);
  assert.ok(Math.abs(first.createdAt - Date.now()) < 60000);
  const until = first.paidUntil;
  await owner.patch(`workspaces/${w.body.id}`, { createdAt: Date.parse('2099-01-01'), type: 'gold' });
  const after = await row(w.body.id);
  assert.equal(after.paidUntil, until);
  assert.equal(after.type, 'cafe');

  // Deleting the panel and making a new one keeps the first free month's end.
  assert.equal((await owner.call('DELETE', `/api/doc?path=workspaces/${w.body.id}`)).status, 200);
  const again = await owner.add('workspaces', { name: 'کافه دوباره', type: 'cafe' });
  assert.equal((await row(again.body.id)).paidUntil, until);
  assert.equal((await row(again.body.id)).trial, false);

  // When that free month is already over, a panel made again starts read-only.
  const db = new pg.Client({ connectionString: DB });
  await db.connect();
  await db.query(`update users set trial_until=$2 where phone=$1`, ['09128888891', Date.parse('2020-01-31')]);
  await db.end();
  await owner.call('DELETE', `/api/doc?path=workspaces/${again.body.id}`);
  const late = await owner.add('workspaces', { name: 'کافه سوم', type: 'cafe' });
  assert.equal((await row(late.body.id)).paidUntil, '2020-01-31');
  assert.equal((await owner.add(`workspaces/${late.body.id}/tasks`, { title: 'x' })).body.error, 'subscription_expired');
  assert.ok(until > today);
});

test('public business page', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  const other = new Client();
  const anon = new Client();
  const admin = await adminClient();
  await owner.login('09129999991');
  await other.login('09129999992');
  const w = await owner.add('workspaces', { name: 'سالن صفحه', type: 'salon' });
  const ws = `workspaces/${w.body.id}`;
  const sv = await owner.add(`${ws}/services`, { name: 'کوتاهی', price: 300000 });
  assert.equal((await anon.call('GET', '/api/public/salon-page')).status, 404);

  // Slugs are checked and unique; the owner cannot set a custom domain.
  assert.equal((await owner.patch(ws, { page: { on: true, slug: 'Bad Slug!' } })).body.error, 'bad_slug');
  assert.equal((await owner.patch(ws, { page: { on: true, slug: 'salon-page', domain: 'x.ir', about: 'سلام' } })).status, 200);
  const w2 = await other.add('workspaces', { name: 'دیگری', type: 'cafe' });
  assert.equal((await other.patch(`workspaces/${w2.body.id}`, { page: { on: true, slug: 'salon-page' } })).status, 409);

  const page = (await anon.call('GET', '/api/public/salon-page')).body;
  assert.equal(page.name, 'سالن صفحه');
  assert.equal(page.page.about, 'سلام');
  assert.equal(page.book, false); // basic plan: no booking
  assert.equal(page.badge, true);
  assert.deepEqual(page.items.map((x) => x.name), ['کوتاهی']);

  // Joining the club works on every plan, once per phone.
  const join = (b) => anon.call('POST', '/api/public/salon-page/join', b);
  assert.equal((await join({ name: 'مینا', phone: 'bad' })).body.error, 'bad_contact');
  assert.equal((await join({ name: 'مینا', phone: '۰۹۱۲۵۵۵۶۶۶۶', birthday: '6-15' })).status, 200);
  assert.equal((await join({ name: 'مینا', phone: '09125556666' })).body.already, true);
  const members = (await owner.get(`${ws}/members`)).body.docs;
  assert.equal(members.length, 1);
  assert.equal(members[0].data.birthday, '6-15');

  const day = new Date(Date.now() + 3.5 * 3600000 + 86400000).toISOString().slice(0, 10);
  const book = (b) => anon.call('POST', '/api/public/salon-page/book', { name: 'مینا', phone: '09125556666', serviceId: sv.body.id, date: day, time: '10:30', ...b });
  assert.equal((await book()).body.error, 'not_available');
  await admin.patch(ws, { plan: 'pro' });
  assert.equal((await anon.call('GET', '/api/public/salon-page')).body.book, true);
  assert.equal((await book({ date: '2020-01-01' })).body.error, 'bad_date');
  assert.equal((await book()).status, 200);
  const ap = (await owner.get(`${ws}/appointments`)).body.docs;
  assert.equal(ap.length, 1);
  assert.equal(ap[0].data.status, 'رزرو');
  assert.equal(ap[0].data.price, 300000);
  assert.equal(ap[0].data.source, 'سایت');
  assert.equal((await owner.get(`${ws}/clients`)).body.docs.length, 1);

  // Orders go into the café's orders and take ingredients out of stock.
  const cafe = `workspaces/${w2.body.id}`;
  await admin.patch(cafe, { plan: 'pro' });
  await other.patch(cafe, { page: { on: true, slug: 'cafe-page' } });
  const inv = await other.add(`${cafe}/inventory`, { name: 'قهوه', stock: 1, unit: 'کیلو' });
  const m = await other.add(`${cafe}/menu`, { name: 'اسپرسو', price: 90000, available: true, recipe: [{ iid: inv.body.id, qty: 0.02 }] });
  const order = (b) => anon.call('POST', '/api/public/cafe-page/order', { name: 'رضا', phone: '09127778888', items: [{ id: m.body.id, qty: 2 }, { id: 'nope', qty: 1 }], ...b });
  assert.equal((await order({ mode: 'delivery' })).body.error, 'bad_address');
  const o = await order();
  assert.equal(o.status, 200);
  assert.equal(o.body.total, 180000);
  const fo = (await other.get(`${cafe}/forders`)).body.docs;
  assert.equal(fo[0].data.kind, 'بیرون‌بر');
  assert.equal(fo[0].data.status, 'ثبت‌شده');
  const stock = (await other.get(`${cafe}/inventory`)).body.docs[0].data.stock;
  assert.equal(stock, 0.96);

  // Turned off or expired: no page, no orders.
  await admin.patch(cafe, { paidUntil: '2020-01-01' });
  assert.equal((await order()).body.error, 'subscription_expired');
  await owner.patch(ws, { page: { on: false, slug: 'salon-page' } });
  assert.equal((await anon.call('GET', '/api/public/salon-page')).status, 404);
});

test('building management collections and roles', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  const janitor = new Client();
  const board = new Client();
  await owner.login('09124444441');
  await janitor.login('09124444442');
  await board.login('09124444443');
  const w = await owner.add('workspaces', { name: 'برج نمونه', type: 'building' });
  const ws = `workspaces/${w.body.id}`;
  await owner.add(`${ws}/people`, { name: 'مالک', role: 'owner', uid: (await owner.call('GET', '/api/me')).body.id });
  await owner.add(`${ws}/people`, { name: 'سرایدار', role: 'staff', phone: '09124444442' });
  await owner.add(`${ws}/people`, { name: 'هیئت مدیره', role: 'board', phone: '09124444443' });
  await janitor.login('09124444442');
  await board.login('09124444443');
  const u = await owner.add(`${ws}/units`, { no: '۱۲', area: 100, occ: 'مالک ساکن', people: 3 });
  assert.equal(u.status, 200);
  assert.equal((await owner.add(`${ws}/dues`, { unit: u.body.id, month: '1405-09', amount: 2000000, paid: false })).status, 200);
  assert.equal((await owner.add(`${ws}/tickets`, { title: 'لامپ', status: 'جدید' })).status, 200);
  assert.equal((await owner.add(`${ws}/notices`, { title: 'جلسه', text: 'جمعه' })).status, 200);
  // The janitor works on requests but does not see the charge book or the costs.
  assert.equal((await janitor.get(`${ws}/tickets`)).body.docs.length, 1);
  assert.equal((await janitor.get(`${ws}/dues`)).status, 403);
  assert.equal((await janitor.get(`${ws}/costs`)).status, 403);
  // The board sees the money.
  assert.equal((await board.get(`${ws}/dues`)).body.docs.length, 1);
  assert.equal((await board.get(`${ws}/costs`)).status, 200);
});

test('a second business panel needs an active Pro or VIP panel', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  const admin = await adminClient();
  await owner.login('09121212121');
  // The first panel is free to make, on any plan.
  const first = await owner.add('workspaces', { name: 'کافه اول', type: 'cafe' });
  assert.equal(first.status, 200);
  const ws = `workspaces/${first.body.id}`;

  // A second one is refused while every own panel is on the basic plan.
  const no = await owner.add('workspaces', { name: 'سالن دوم', type: 'salon' });
  assert.equal(no.status, 403);
  assert.equal(no.body.error, 'multi_needs_pro');

  // Once one panel is Pro, more panels can be made.
  await admin.patch(ws, { plan: 'pro', paidUntil: '2099-01-01' });
  assert.equal((await owner.add('workspaces', { name: 'سالن دوم', type: 'salon' })).status, 200);

  // An expired Pro panel does not count.
  await admin.patch(ws, { paidUntil: '2020-01-01' });
  assert.equal((await owner.add('workspaces', { name: 'سوم', type: 'retail' })).status, 403);

  // Being team staff elsewhere does not use up the free first panel.
  const staff = new Client();
  const s = await staff.login('09121212122');
  await admin.patch(ws, { paidUntil: '2099-01-01' });
  await owner.add(`${ws}/people`, { name: 'کارمند', role: 'cashier', phone: '09121212122' });
  assert.equal((await staff.add('workspaces', { name: 'پنل خودم', type: 'retail' })).status, 200);
  assert.ok(s.id);
});

test('receipts open with a signed link and show only what the customer should see', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  const stranger = new Client();
  await owner.login('09125252520');
  await stranger.login('09125252521');
  const wsId = (await owner.add('workspaces', { name: 'کافه رسید', type: 'cafe' })).body.id;
  const ws = `workspaces/${wsId}`;
  const o = (await owner.add(`${ws}/forders`, { date: '2026-12-16', time: '12:30', items: [{ name: 'لاته', qty: 2, price: 120000, cost: 33000 }], pay: 'کارت', paid: true, status: 'ثبت‌شده' })).body.id;
  const r = await owner.call('POST', '/api/receipt', { path: `${ws}/forders/${o}` });
  assert.equal(r.status, 200);
  assert.match(r.body.url, /^\/r\//);
  const page = await fetch(BASE + r.body.url);
  assert.equal(page.status, 200);
  const html = await page.text();
  assert.ok(html.includes('کافه رسید') && html.includes('لاته') && html.includes('۲۴۰٬۰۰۰'));
  assert.ok(!html.includes('33000') && !html.includes('۳۳٬۰۰۰'));
  // A changed link, someone else's receipt, or another kind of record does not open.
  assert.equal((await fetch(BASE + r.body.url.slice(0, -2) + 'xx')).status, 404);
  assert.equal((await stranger.call('POST', '/api/receipt', { path: `${ws}/forders/${o}` })).status, 403);
  assert.equal((await owner.call('POST', '/api/receipt', { path: `${ws}/salaries/${o}` })).status, 400);
  // Once the order is deleted, the link stops working.
  await owner.call('DELETE', '/api/doc?path=' + encodeURIComponent(`${ws}/forders/${o}`));
  assert.equal((await fetch(BASE + r.body.url)).status, 404);
});

test('open pages fetch only what changed since their last read', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  const stranger = new Client();
  await owner.login('09126464640');
  await stranger.login('09126464641');
  const ws = `workspaces/${(await owner.add('workspaces', { name: 'کافه تغییرات', type: 'cafe' })).body.id}`;
  const col = `${ws}/notices`;
  const read = (since) => owner.call('GET', `/api/col?path=${encodeURIComponent(col)}&since=${since}`);
  const a = (await owner.add(col, { title: 'یک' })).body.id;
  const b = (await owner.add(col, { title: 'دو' })).body.id;

  const first = (await read(0)).body;
  assert.equal(first.full, true);
  assert.equal(first.docs.length, 2);
  // Nothing changed yet: the cursor is a few seconds back, so the last writes may come again, but nothing else.
  await new Promise((r) => setTimeout(r, 30));
  const old = Date.now() - 60000;
  assert.equal((await read(old)).body.full, false);

  const cursor = Date.now();
  await owner.patch(`${col}/${a}`, { title: 'یک‌ویرایش' });
  assert.equal((await owner.call('DELETE', '/api/doc?path=' + encodeURIComponent(`${col}/${b}`))).status, 200);
  const c = (await owner.add(col, { title: 'سه' })).body.id;
  const delta = (await read(cursor)).body;
  assert.equal(delta.full, false);
  assert.deepEqual(delta.docs.map((d) => d.id).sort(), [a, c].sort());
  assert.deepEqual(delta.deleted, [b]);
  assert.equal(delta.docs.find((d) => d.id === a).data.title, 'یک‌ویرایش');
  // A very old cursor gets everything again; outsiders still get nothing.
  assert.equal((await read(1)).body.full, true);
  assert.equal((await stranger.call('GET', `/api/col?path=${encodeURIComponent(col)}&since=${cursor}`)).status, 403);
});

test('a specialist cannot get two appointments at the same time', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  await owner.login('09129191910');
  const ws = `workspaces/${(await owner.add('workspaces', { name: 'سالن تداخل', type: 'salon' })).body.id}`;
  const color = (await owner.add(`${ws}/services`, { name: 'رنگ مو', price: 2500000, dur: 120 })).body.id;
  const cut = (await owner.add(`${ws}/services`, { name: 'کوتاهی', price: 450000 })).body.id;
  const base = { date: '2030-01-05', staff: 'p1', status: 'رزرو', clientName: 'مینا' };
  assert.equal((await owner.add(`${ws}/appointments`, { ...base, time: '10:00', serviceId: color })).status, 200);
  // Colour takes two hours, so 11:30 is taken but 12:00 is free; a cut is 30 minutes by default.
  const clash = await owner.add(`${ws}/appointments`, { ...base, time: '11:30', serviceId: cut, clientName: 'سارا' });
  assert.equal(clash.status, 409);
  assert.equal(clash.body.error, 'slot_taken');
  assert.equal(clash.body.time, '10:00');
  assert.equal(clash.body.client, 'مینا');
  assert.equal((await owner.add(`${ws}/appointments`, { ...base, time: '09:30', serviceId: cut })).status, 200);
  assert.equal((await owner.add(`${ws}/appointments`, { ...base, time: '09:45', serviceId: cut })).status, 409);
  const noon = await owner.add(`${ws}/appointments`, { ...base, time: '12:00', serviceId: cut });
  assert.equal(noon.status, 200);
  // Another specialist, or a cancelled appointment, does not clash.
  assert.equal((await owner.add(`${ws}/appointments`, { ...base, staff: 'p2', time: '10:00', serviceId: cut })).status, 200);
  const late = await owner.add(`${ws}/appointments`, { ...base, time: '13:00', serviceId: cut, status: 'لغو' });
  assert.equal(late.status, 200);
  // Moving one onto a taken time is refused; a deliberate double-booking goes through with force.
  assert.equal((await owner.patch(`${ws}/appointments/${noon.body.id}`, { time: '10:30' })).status, 409);
  assert.equal((await owner.patch(`${ws}/appointments/${noon.body.id}`, { note: 'ok' })).status, 200);
  assert.equal((await owner.add(`${ws}/appointments`, { ...base, time: '11:00', serviceId: cut, force: true })).status, 200);
  const all = (await owner.get(`${ws}/appointments`)).body.docs;
  assert.ok(all.every((d) => !('force' in d.data)));
});

test('sales are priced and taken off the shelf on the server, and running numbers never repeat', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  const till = new Client();
  await owner.login('09127878780');
  await till.login('09127878781');
  const ws = `workspaces/${(await owner.add('workspaces', { name: 'مغازه فروش', type: 'retail' })).body.id}`;
  await owner.add(`${ws}/people`, { name: 'صندوق', role: 'cashier', phone: '09127878781' });
  await till.login('09127878781');
  const pid = (await owner.add(`${ws}/products`, { name: 'شامپو', price: 50000, cost: 30000, stock: 10 })).body.id;
  const stock = async () => (await owner.get(`${ws}/products`)).body.docs.find((d) => d.id === pid).data.stock;

  // The price comes from the product list, not from the browser.
  const s1 = await till.add(`${ws}/rsales`, { items: [{ pid, qty: 2, price: 1 }], amount: 2, method: 'نقد' });
  assert.equal(s1.status, 200);
  let sale = (await owner.get(`${ws}/rsales`)).body.docs.find((d) => d.id === s1.body.id).data;
  assert.equal(sale.amount, 100000);
  assert.equal(sale.items[0].price, 50000);
  assert.equal(await stock(), 8);

  // Two tills selling at once both count.
  await Promise.all([1, 2, 3, 4].map(() => till.add(`${ws}/rsales`, { items: [{ pid, qty: 1 }], method: 'نقد' })));
  assert.equal(await stock(), 4);

  // Selling more than is on the shelf stops at zero, and deleting the sale gives back only what it took.
  const big = await till.add(`${ws}/rsales`, { items: [{ pid, qty: 6 }], method: 'نقد' });
  assert.equal(await stock(), 0);
  assert.equal((await owner.call('DELETE', '/api/doc?path=' + encodeURIComponent(`${ws}/rsales/${big.body.id}`))).status, 200);
  assert.equal(await stock(), 4);

  // The amount of a recorded sale cannot be edited, and a sale with nothing in it is refused.
  await owner.patch(`${ws}/rsales/${s1.body.id}`, { amount: 1, note: 'ok' });
  sale = (await owner.get(`${ws}/rsales`)).body.docs.find((d) => d.id === s1.body.id).data;
  assert.equal(sale.amount, 100000);
  assert.equal(sale.note, 'ok');
  assert.equal((await till.add(`${ws}/rsales`, { items: [], amount: 0, method: 'نقد' })).status, 400);
  // A client cannot plant a record of stock taken.
  const fake = await till.add(`${ws}/rsales`, { amount: 5000, method: 'نقد', stockOut: { [pid]: 50 } });
  assert.equal((await owner.call('DELETE', '/api/doc?path=' + encodeURIComponent(`${ws}/rsales/${fake.body.id}`))).status, 200);
  assert.equal(await stock(), 4);
});

test('online-shop orders give stock back when cancelled, and gold invoices are worked out on the server', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  await owner.login('09127878782');
  const shop = `workspaces/${(await owner.add('workspaces', { name: 'شاپ', type: 'shop' })).body.id}`;
  const pid = (await owner.add(`${shop}/products`, { name: 'کیف', price: 200000, stock: 5 })).body.id;
  const stock = async () => (await owner.get(`${shop}/products`)).body.docs.find((d) => d.id === pid).data.stock;
  const o = await owner.add(`${shop}/sorders`, { items: [{ pid, qty: 2 }], fee: 30000, status: 'جدید', customer: 'سارا' });
  assert.equal(await stock(), 3);
  const order = `${shop}/sorders/${o.body.id}`;
  await owner.patch(order, { status: 'لغو' });
  assert.equal(await stock(), 5);
  await owner.patch(order, { status: 'لغو' });
  assert.equal(await stock(), 5);
  await owner.patch(order, { status: 'جدید' });
  assert.equal(await stock(), 3);

  const jeweler = new Client();
  await jeweler.login('09127878783');
  const gold = `workspaces/${(await jeweler.add('workspaces', { name: 'طلا', type: 'gold' })).body.id}`;
  // The buying rate (real profit of a gold shop) is a Pro feature.
  await (await adminClient()).patch(gold, { plan: 'pro' });
  const gid = (await jeweler.add(`${gold}/products`, { name: 'النگو', weight: 10, karat: 750, stock: 1, buyRate: 4000000 })).body.id;
  const g = await jeweler.add(`${gold}/gsales`, { kind: 'فروش', pid: gid, weight: 10, karat: 750, rate: 5000000, wage: 10, profit: 7, tax: 10, amount: 1, method: 'نقد' });
  const inv = (await jeweler.get(`${gold}/gsales`)).body.docs.find((d) => d.id === g.body.id).data;
  // 50,000,000 metal + 5,000,000 wage + 3,850,000 profit + 885,000 tax
  assert.equal(inv.amount, 59735000);
  assert.equal(inv.buyRate, 4000000);
  assert.equal((await jeweler.get(`${gold}/products`)).body.docs[0].data.stock, 0);

  // Repair receipts get the next number from the server, even when two are made at once.
  const fixer = new Client();
  await fixer.login('09127878784');
  const rep = `workspaces/${(await fixer.add('workspaces', { name: 'تعمیر', type: 'repair' })).body.id}`;
  const codes = (await Promise.all([1, 2, 3].map(() => fixer.add(`${rep}/jobs`, { code: '1001', customer: 'x' })))).map((r) => r.body.code);
  assert.deepEqual(codes.sort(), ['1001', '1002', '1003']);
});

test('pilot numbers count sign-ups, first records and weekly use', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const admin = await adminClient();
  const owner = new Client();
  const staff = new Client();
  await owner.login('09125656560');
  await staff.login('09125656561');
  const before = (await admin.call('GET', '/api/admin/metrics')).body;
  const ws = (await owner.add('workspaces', { name: 'کافه سنجش', type: 'cafe' })).body.id;
  await owner.add(`workspaces/${ws}/people`, { name: 'کارمند', role: 'cashier', phone: '09125656561' });
  // Only the owner set things up so far: the panel has no real use yet.
  let m = (await admin.call('GET', '/api/admin/metrics')).body;
  let b = m.businesses.find((x) => x.id === ws);
  assert.equal(b.used, false);
  assert.equal(m.funnel.madeBusiness, before.funnel.madeBusiness + 1);
  assert.equal(m.funnel.firstRecord, before.funnel.firstRecord);

  // The staff member signs in again (to be linked) and records an order.
  await staff.login('09125656561');
  assert.equal((await staff.add(`workspaces/${ws}/orders`, { items: [], total: 0 })).status, 200);
  m = (await admin.call('GET', '/api/admin/metrics')).body;
  b = m.businesses.find((x) => x.id === ws);
  assert.equal(b.used, true);
  assert.equal(b.days7, 1);
  assert.equal(b.people28, 2);
  assert.equal(b.writes28, 2);
  assert.equal(m.funnel.firstRecord, before.funnel.firstRecord + 1);
  assert.equal(m.weeks.length, 8);
  assert.ok(m.weeks[0].businesses >= 1);
  assert.ok(m.staff.joined >= 1 && m.staff.activeWeek >= 1);
  // Samples are not counted, and only the admin can see this.
  assert.ok(!m.businesses.some((x) => x.name === '' && x.type === ''));
  assert.equal((await owner.call('GET', '/api/admin/metrics')).status, 403);
});

test('the admin can turn on a code from an authenticator app, and admin actions are logged', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const admin = await adminClient();
  const owner = new Client();
  const stranger = new Client();
  await owner.login('09123434340');
  await stranger.login('09123434341');
  const ws = (await owner.add('workspaces', { name: 'لاگ ادمین', type: 'cafe' })).body.id;

  // Others cannot use these routes or read the log.
  assert.equal((await stranger.call('GET', '/api/admin/log')).status, 403);
  assert.equal((await stranger.call('POST', '/api/admin/totp/setup', {})).status, 403);

  // Turning it on: a secret, then one code from the app. A wrong code changes nothing.
  const s = await admin.call('POST', '/api/admin/totp/setup', {});
  assert.equal(s.status, 200);
  assert.match(s.body.url, /^otpauth:\/\/totp\//);
  assert.equal((await admin.call('POST', '/api/admin/totp/enable', { code: '000000' })).status, 400);
  assert.equal((await admin.call('POST', '/api/admin/totp/enable', { code: totp.codeAt(s.body.secret) })).status, 200);
  // The session that turned it on stays open.
  assert.equal((await admin.call('GET', '/api/admin/overview')).status, 200);

  // A new sign-in on the admin phone is locked until the code is typed.
  const fresh = new Client();
  const me = await fresh.login(ADMIN);
  assert.equal(me.isAdmin, false);
  assert.equal((await fresh.call('GET', '/api/me')).body.adminLocked, true);
  assert.equal((await fresh.call('GET', '/api/admin/overview')).body.error, 'totp_required');
  assert.equal((await fresh.get(`workspaces/${ws}/orders`)).status, 403);
  assert.equal((await fresh.call('POST', '/api/admin/totp/verify', { code: '123' })).status, 400);
  assert.equal((await fresh.call('POST', '/api/admin/totp/verify', { code: totp.codeAt(s.body.secret) })).status, 200);
  assert.equal((await fresh.call('GET', '/api/me')).body.adminLocked, false);
  assert.equal((await fresh.call('GET', '/api/admin/overview')).status, 200);

  // Changes to someone else's business, and account actions, go in the log.
  assert.equal((await fresh.patch(`workspaces/${ws}`, { plan: 'pro' })).status, 200);
  const sid = (await fresh.call('GET', '/api/admin/overview')).body.users.find((u) => u.phone === '09123434341')?.id;
  assert.equal((await fresh.call('POST', '/api/admin/user', { id: sid, blocked: true })).status, 200);
  const log = (await fresh.call('GET', '/api/admin/log')).body.items;
  const actions = log.map((x) => x.action);
  for (const a of ['totp_enabled', 'totp_failed', 'totp_login', 'update']) assert.ok(actions.includes(a), a);
  assert.equal(log.find((x) => x.action === 'update').target, `workspaces/${ws}`);
  assert.equal(log.find((x) => x.action === 'update').detail.plan, 'pro');
  assert.ok(actions.includes('block_user'));

  // Turning it off needs a code too, so the other tests' admin session is as before.
  assert.equal((await admin.call('POST', '/api/admin/totp/disable', { code: '000000' })).status, 400);
  assert.equal((await admin.call('POST', '/api/admin/totp/disable', { code: totp.codeAt(s.body.secret) })).status, 200);
});

test('the puzzle check refuses missing, wrong, expired and reused answers', () => {
  const c = challenge(Date.now()).challenge;
  assert.equal(verify('', 12), false);
  assert.equal(verify(`${c}|abc`, 12), false);
  const ans = solve(c, 12);
  assert.equal(verify(ans, 12), true);
  assert.equal(verify(ans, 12), false); // only once
  const forged = ans.replace(/\.[^.|]+\|/, '.AAAAAAAAAAAAAAAAAAAAAA|');
  assert.equal(verify(forged, 12), false);
  const old = solve(challenge(Date.now() - 10 * 60 * 1000).challenge, 12);
  assert.equal(verify(old, 12), false);
  assert.equal(verify('', 0), true);
});

test('sign-up, login codes and public forms need the puzzle solved', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const r = await fetch(`${BASE}/api/auth/request`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-smarto': '1' }, body: JSON.stringify({ phone: '09125550101' }) });
  assert.equal(r.status, 428);
  const j = await r.json();
  assert.equal(j.error, 'pow_required');
  assert.equal(j.bits, 8);
  const ok = await new Client().call('POST', '/api/auth/request', { phone: '09125550101' });
  assert.equal(ok.status, 200);
  const pub = await fetch(`${BASE}/api/public/nope/join`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-smarto': '1' }, body: '{}' });
  assert.equal(pub.status, 428);
});

test('the owner downloads all their data as Excel or JSON', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  const staff = new Client();
  await owner.login('09126440001');
  const w = await owner.add('workspaces', { name: 'کافه خروجی', type: 'cafe' });
  const ws = `workspaces/${w.body.id}`;
  await owner.add(`${ws}/people`, { name: 'گارسون', role: 'waiter', phone: '09126440002' });
  await owner.add(`${ws}/menu`, { name: 'لاته <ویژه> & "داغ"', price: 85000 });
  await owner.add(`${ws}/forders`, { items: [{ name: 'لاته', qty: 2, price: 85000 }], paid: true });
  await staff.login('09126440002');
  const get = (c, f = '') => fetch(`${BASE}/api/export?ws=${w.body.id}${f}`, { headers: { cookie: c.cookie } });

  const x = await get(owner);
  assert.equal(x.status, 200);
  assert.match(x.headers.get('content-type'), /spreadsheetml/);
  assert.match(x.headers.get('content-disposition'), /\.xlsx"/);
  const buf = Buffer.from(await x.arrayBuffer());
  assert.equal(buf.subarray(0, 2).toString(), 'PK');
  const text = buf.toString('utf8');
  assert.ok(text.includes('لاته &lt;ویژه&gt; &amp; &quot;داغ&quot;'));
  assert.ok(text.includes('name="منو"'));

  const j = await (await get(owner, '&format=json')).json();
  assert.equal(j.workspace.name, 'کافه خروجی');
  assert.equal(j.collections.menu[0].price, 85000);
  assert.equal(j.collections.forders.length, 1);

  assert.equal((await get(staff)).status, 403);
  assert.equal((await get(new Client())).status, 401);
  assert.equal((await fetch(`${BASE}/api/export?ws=salon1`, { headers: { cookie: owner.cookie } })).status, 403);
});

test('records carry the name of whoever is signed in', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  const cashier = new Client();
  const me = await owner.login('09126550001');
  const w = await owner.add('workspaces', { name: 'کافه نویسنده', type: 'cafe' });
  const ws = `workspaces/${w.body.id}`;
  const op = await owner.add(`${ws}/people`, { name: 'مالک', role: 'owner', uid: me.id });
  const cp = await owner.add(`${ws}/people`, { name: 'صندوقدار', role: 'cashier', phone: '09126550002' });
  await cashier.login('09126550002');
  // The owner cannot record an order in the cashier's name, nor the cashier in the owner's.
  const a = await owner.add(`${ws}/forders`, { status: 'جدید', items: [], by: cp.body.id });
  const b = await cashier.add(`${ws}/forders`, { status: 'جدید', items: [], by: op.body.id });
  const t = await cashier.add(`${ws}/tasks`, { title: 'x', from: op.body.id, to: op.body.id });
  const byId = async (col) => Object.fromEntries((await owner.get(`${ws}/${col}`)).body.docs.map((d) => [d.id, d.data]));
  const orders = await byId('forders');
  assert.equal(orders[a.body.id].by, op.body.id);
  assert.equal(orders[b.body.id].by, cp.body.id);
  assert.equal((await byId('tasks'))[t.body.id].from, cp.body.id);
  // And cannot rewrite it later.
  await cashier.patch(`${ws}/forders/${a.body.id}`, { by: cp.body.id, status: 'آماده' });
  const after = (await byId('forders'))[a.body.id];
  assert.equal(after.by, op.body.id);
  assert.equal(after.status, 'آماده');
});

test('every change is kept in the history, and deleted records come back', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  const cashier = new Client();
  const admin = await adminClient();
  await owner.login('09126660001');
  const w = await owner.add('workspaces', { name: 'سوپر تاریخچه', type: 'retail' });
  const wsId = w.body.id;
  const ws = `workspaces/${wsId}`;
  await owner.add(`${ws}/people`, { name: 'فروشنده', role: 'seller', phone: '09126660002' });
  await cashier.login('09126660002');
  const s = await cashier.add(`${ws}/rsales`, { amount: 100, method: 'نقد' });
  // What was sold is fixed once recorded (the server prices sales), so the change is to the note.
  await cashier.patch(`${ws}/rsales/${s.body.id}`, { note: 'مشتری ثابت' });
  await owner.call('DELETE', `/api/doc?path=${ws}/rsales/${s.body.id}`);
  assert.equal((await owner.get(`${ws}/rsales`)).body.docs.length, 0);

  const h = (await owner.call('GET', `/api/history?ws=${wsId}&col=rsales`)).body.items;
  assert.deepEqual(h.map((x) => x.op), ['delete', 'update', 'add']);
  assert.equal(h[1].before.note, undefined);
  assert.equal(h[1].after.note, 'مشتری ثابت');
  assert.equal(h[1].byPhone, '09126660002');
  assert.equal(h[0].before.amount, 100);
  // Staff do not read the history or restore.
  assert.equal((await cashier.call('GET', `/api/history?ws=${wsId}`)).status, 403);
  assert.equal((await cashier.call('POST', '/api/history/restore', { ws: wsId, id: h[0].id })).status, 403);
  // The owner brings the sale back, once.
  assert.equal((await owner.call('POST', '/api/history/restore', { ws: wsId, id: h[0].id })).status, 200);
  const back = (await owner.get(`${ws}/rsales`)).body.docs;
  assert.equal(back.length, 1);
  assert.equal(back[0].id, s.body.id);
  assert.equal(back[0].data.amount, 100);
  assert.equal(back[0].data.note, 'مشتری ثابت');
  assert.equal((await owner.call('POST', '/api/history/restore', { ws: wsId, id: h[0].id })).body.error, 'already_restored');
  // Strangers see nothing.
  assert.equal((await new Client().call('GET', `/api/history?ws=${wsId}`)).status, 404);

  // Deleting the whole business hides it, but the admin can bring it back with everything in it.
  assert.equal((await owner.call('DELETE', `/api/doc?path=${ws}`)).status, 200);
  assert.ok(!(await owner.get('workspaces')).body.docs.some((x) => x.id === wsId));
  assert.equal((await cashier.get(`${ws}/rsales`)).status, 403);
  assert.equal((await owner.add(`${ws}/rsales`, { amount: 1 })).status, 403);
  const row = (await admin.call('GET', '/api/admin/overview')).body.workspaces.find((x) => x.id === wsId);
  assert.equal(row.deleted, true);
  // The owner cannot undelete it themselves.
  assert.equal((await owner.patch(ws, { deletedAt: null })).status, 404);
  await admin.patch(ws, { deletedAt: null, deletedBy: null });
  assert.ok((await owner.get('workspaces')).body.docs.some((x) => x.id === wsId));
  assert.equal((await owner.get(`${ws}/rsales`)).body.docs.length, 1);
});

test('the server enforces what each role may do with records', { skip: !DB && 'TEST_DATABASE_URL not set' }, async (t) => {
  const admin = await adminClient();
  let n = 0;
  // Makes a business of `type` with one team member per role, each logged in.
  const team = async (type, roles) => {
    const owner = new Client();
    const base = 9129990000 + (n += 10);
    await owner.login('0' + base);
    const w = await owner.add('workspaces', { name: 'کسب‌وکار ' + type, type });
    const ws = `workspaces/${w.body.id}`;
    await admin.patch(ws, { plan: 'pro', paidUntil: '2099-01-01' });
    const out = { owner, ws, id: {} };
    let k = 0;
    for (const role of roles) {
      const phone = '0' + (base + ++k);
      const p = await owner.add(`${ws}/people`, { name: role + k, role, phone });
      const c = new Client();
      await c.login(phone);
      out[role + (out[role] ? k : '')] = c;
      out.id[role + (out.id[role] ? k : '')] = p.body.id;
    }
    return out;
  };
  const ids = async (c, path) => (await c.get(path)).body.docs.map((d) => d.id).sort();

  await t.test('a waiter cancels an order but cannot delete it; a manager can', async () => {
    const b = await team('cafe', ['waiter', 'manager']);
    const o = await b.waiter.add(`${b.ws}/forders`, { date: '2026-12-16', items: [], status: 'ثبت‌شده' });
    assert.equal((await b.waiter.call('DELETE', `/api/doc?path=${b.ws}/forders/${o.body.id}`)).status, 403);
    assert.equal((await b.waiter.patch(`${b.ws}/forders/${o.body.id}`, { status: 'لغو' })).status, 200);
    assert.equal((await b.manager.call('DELETE', `/api/doc?path=${b.ws}/forders/${o.body.id}`)).status, 200);
    // Records without money, like tasks, stay deletable by whoever made them.
    const mine = await b.waiter.add(`${b.ws}/tasks`, { title: 'x', from: b.id.waiter });
    const theirs = await b.manager.add(`${b.ws}/tasks`, { title: 'y', from: b.id.manager, to: b.id.waiter });
    assert.equal((await b.waiter.call('DELETE', `/api/doc?path=${b.ws}/tasks/${theirs.body.id}`)).status, 403);
    assert.equal((await b.waiter.call('DELETE', `/api/doc?path=${b.ws}/tasks/${mine.body.id}`)).status, 200);
  });

  await t.test('stylists and dentists see and change only their own appointments', async () => {
    const b = await team('dental', ['staff', 'staff', 'front']);
    const [s1, s2] = [b.id.staff, b.id.staff2];
    const a1 = await b.front.add(`${b.ws}/appointments`, { date: '2026-12-16', staff: s1, status: 'رزرو' });
    const a2 = await b.front.add(`${b.ws}/appointments`, { date: '2026-12-16', staff: s2, status: 'رزرو' });
    await b.owner.add(`${b.ws}/plans`, { dentist: s2, clientName: 'الف', items: [] });
    assert.deepEqual(await ids(b.staff, `${b.ws}/appointments`), [a1.body.id]);
    assert.equal((await ids(b.front, `${b.ws}/appointments`)).length, 2);
    assert.equal((await b.staff.get(`${b.ws}/plans`)).body.docs.length, 0);
    assert.equal((await b.staff2.get(`${b.ws}/plans`)).body.docs.length, 1);
    assert.equal((await b.staff.patch(`${b.ws}/appointments/${a2.body.id}`, { status: 'انجام‌شده' })).status, 403);
    assert.equal((await b.staff.patch(`${b.ws}/appointments/${a1.body.id}`, { status: 'انجام‌شده', staff: s2 })).status, 200);
    assert.deepEqual(await ids(b.staff, `${b.ws}/appointments`), [a1.body.id]);
  });

  await t.test('agents and technicians see only their own records', async () => {
    const re = await team('realestate', ['agent', 'agent']);
    await re.owner.add(`${re.ws}/clients`, { name: 'خریدار ۱', agent: re.id.agent });
    await re.owner.add(`${re.ws}/clients`, { name: 'خریدار ۲', agent: re.id.agent2 });
    await re.owner.add(`${re.ws}/deals`, { commission: 1, agent: re.id.agent2 });
    assert.deepEqual((await re.agent.get(`${re.ws}/clients`)).body.docs.map((d) => d.data.name), ['خریدار ۱']);
    assert.equal((await re.agent.get(`${re.ws}/deals`)).body.docs.length, 0);
    // A client an agent adds for someone else stays theirs.
    await re.agent.add(`${re.ws}/clients`, { name: 'خریدار ۳', agent: re.id.agent2 });
    assert.equal((await re.agent.get(`${re.ws}/clients`)).body.docs.length, 2);

    const rp = await team('repair', ['tech', 'tech']);
    await rp.owner.add(`${rp.ws}/jobs`, { tech: rp.id.tech, status: 'در صف' });
    await rp.owner.add(`${rp.ws}/jobs`, { tech: rp.id.tech2, status: 'در صف' });
    assert.equal((await rp.tech.get(`${rp.ws}/jobs`)).body.docs.length, 1);
    assert.equal((await rp.owner.get(`${rp.ws}/jobs`)).body.docs.length, 2);
  });

  await t.test('car sellers do not see buy prices or profit; partners see only their cars', async () => {
    const b = await team('cars', ['seller', 'partner']);
    const car = await b.owner.add(`${b.ws}/cars`, { make: 'پژو', buyPrice: 500, price: 700, expenses: [{ amount: 20 }], partners: [{ id: b.id.partner, share: 50 }], status: 'موجود' });
    await b.owner.add(`${b.ws}/cars`, { make: 'پراید', buyPrice: 100, price: 150, status: 'موجود' });
    const seen = (await b.seller.get(`${b.ws}/cars`)).body.docs;
    assert.equal(seen.length, 2);
    assert.ok(seen.every((c) => c.data.buyPrice === undefined && c.data.expenses === undefined && c.data.partners === undefined));
    // The seller's sale gets its profit from the stored costs, whatever the browser sent.
    const d = await b.seller.add(`${b.ws}/cdeals`, { car: car.body.id, price: 800, commission: 10, profit: 999999 });
    const deal = (await b.owner.get(`${b.ws}/cdeals`)).body.docs.find((x) => x.id === d.body.id);
    assert.equal(deal.data.profit, 800 - 520 + 10);
    assert.equal((await b.seller.get(`${b.ws}/cdeals`)).body.docs[0].data.profit, undefined);
    // Changing a car does not let the seller touch or wipe the buy price.
    await b.seller.call('PUT', '/api/doc', { path: `${b.ws}/cars/${car.body.id}`, data: { make: 'پژو', price: 750, buyPrice: 1 } });
    const after = (await b.owner.get(`${b.ws}/cars`)).body.docs.find((x) => x.id === car.body.id);
    assert.equal(after.data.buyPrice, 500);
    assert.equal(after.data.price, 750);
    // A partner sees only the cars they hold a share in.
    assert.deepEqual(await ids(b.partner, `${b.ws}/cars`), [car.body.id]);
  });

  await t.test('a branch cannot confirm its own payment', async () => {
    const b = await team('store', ['branch']);
    const pay = await b.branch.add(`${b.ws}/payments`, { amount: 100, confirmed: true });
    const row = async () => (await b.owner.get(`${b.ws}/payments`)).body.docs.find((x) => x.id === pay.body.id).data;
    assert.equal((await row()).confirmed, false);
    await b.branch.patch(`${b.ws}/payments/${pay.body.id}`, { confirmed: true, amount: 120 });
    assert.equal((await row()).confirmed, false);
    assert.equal((await row()).amount, 120);
    await b.owner.patch(`${b.ws}/payments/${pay.body.id}`, { confirmed: true });
    assert.equal((await row()).confirmed, true);
  });
});

test('nobody gets into an account or a business by typing a phone number', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const admin = await adminClient();
  const owner = new Client();
  const otpUser = new Client();
  const attacker = new Client();
  const staff = new Client();
  await owner.login('09127770001');
  const w = await owner.add('workspaces', { name: 'کافه دعوت', type: 'cafe' });
  const wsId = w.body.id;
  const ws = `workspaces/${wsId}`;

  // An account made by login code has no password; signup must not claim it.
  const victim = await otpUser.login('09127770002');
  const code1 = (await admin.call('POST', '/api/admin/invites', {})).body.code;
  assert.equal((await attacker.call('POST', '/api/auth/signup', { phone: '09127770002', password: 'taken1', code: code1 })).body.error, 'exists');
  assert.equal((await attacker.call('POST', '/api/auth/login', { phone: '09127770002', password: 'taken1' })).body.error, 'no_account');
  assert.equal((await otpUser.call('GET', '/api/me')).body.id, victim.id);

  // Someone signs up first with a phone the owner later adds to the team: they are not linked.
  await attacker.call('POST', '/api/auth/signup', { phone: '09127770003', password: 'sneaky1', code: code1 });
  const p = await owner.add(`${ws}/people`, { name: 'صندوقدار', role: 'cashier', phone: '09127770003' });
  assert.equal((await attacker.get(`${ws}/orders`)).status, 403);
  assert.ok(!(await attacker.get('workspaces')).body.docs.some((x) => x.id === wsId));
  // Logging in again does not link them either.
  await attacker.call('POST', '/api/auth/login', { phone: '09127770003', password: 'sneaky1' });
  assert.equal((await attacker.get(`${ws}/orders`)).status, 403);
  // Nor can the account link itself by writing to the team.
  assert.equal((await attacker.patch(`${ws}/people/${p.body.id}`, { uid: 'x' })).status, 403);

  // The owner makes a code for that person; only the owner or GM may.
  assert.equal((await attacker.call('POST', '/api/invite/staff', { ws: wsId, person: p.body.id })).status, 403);
  const sc = await owner.call('POST', '/api/invite/staff', { ws: wsId, person: p.body.id });
  assert.equal(sc.status, 200);
  assert.match(sc.body.code, /^\d{10}$/);
  // A code for one person does not work for an account with another phone.
  assert.equal((await otpUser.call('POST', '/api/invite/accept', { code: sc.body.code })).body.error, 'invite_phone');
  // The right account joins with it, once.
  const ok = await attacker.call('POST', '/api/invite/accept', { code: sc.body.code });
  assert.equal(ok.status, 200);
  assert.equal(ok.body.ws, wsId);
  assert.equal((await attacker.get(`${ws}/orders`)).status, 200);
  assert.equal((await attacker.call('POST', '/api/invite/accept', { code: sc.body.code })).body.error, 'bad_invite');
  assert.equal((await owner.call('POST', '/api/invite/staff', { ws: wsId, person: p.body.id })).body.error, 'already_joined');

  // A new team member can sign up straight away with the owner's code; a newer code replaces an older one.
  const p2 = await owner.add(`${ws}/people`, { name: 'گارسون', role: 'waiter', phone: '09127770004' });
  const old = (await owner.call('POST', '/api/invite/staff', { ws: wsId, person: p2.body.id })).body.code;
  const fresh = (await owner.call('POST', '/api/invite/staff', { ws: wsId, person: p2.body.id })).body.code;
  assert.equal((await staff.call('POST', '/api/auth/signup', { phone: '09127770004', password: 'waiter1', code: old })).body.error, 'bad_invite');
  assert.equal((await staff.call('POST', '/api/auth/signup', { phone: '09127770005', password: 'waiter1', code: fresh })).body.error, 'invite_phone');
  // A refused code creates no account.
  assert.equal((await staff.call('POST', '/api/auth/login', { phone: '09127770005', password: 'waiter1' })).body.error, 'no_account');
  assert.equal((await staff.call('POST', '/api/auth/signup', { phone: '09127770004', password: 'waiter1', code: fresh })).status, 200);
  assert.equal((await staff.get(`${ws}/orders`)).status, 200);

  // A person without a phone gets no code.
  const p3 = await owner.add(`${ws}/people`, { name: 'بی‌شماره', role: 'waiter' });
  assert.equal((await owner.call('POST', '/api/invite/staff', { ws: wsId, person: p3.body.id })).body.error, 'no_phone');

  // Proving the phone with a login code still links the account as before.
  const p4 = await owner.add(`${ws}/people`, { name: 'آشپز', role: 'kitchen', phone: '09127770006' });
  const cook = new Client();
  await cook.login('09127770006');
  assert.equal((await cook.get(`${ws}/orders`)).status, 200);
  assert.ok(p4.body.id);
});

test('staff pay is visible only to the owner, the GM and the person themselves', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  const gm = new Client();
  const stylist = new Client();
  const reception = new Client();
  await owner.login('09128880001');
  const w = await owner.add('workspaces', { name: 'سالن حقوق', type: 'salon' });
  const ws = `workspaces/${w.body.id}`;
  await owner.add(`${ws}/people`, { name: 'مدیر کل', role: 'gm', phone: '09128880002', payType: 'حقوق ماهانه', pay: 30000000 });
  await owner.add(`${ws}/people`, { name: 'آرایشگر', role: 'staff', phone: '09128880003', payType: 'درصدی', pay: 40, commission: 40 });
  await owner.add(`${ws}/people`, { name: 'پذیرش', role: 'reception', phone: '09128880004', payType: 'حقوق ماهانه', pay: 15000000 });
  await gm.login('09128880002');
  await stylist.login('09128880003');
  await reception.login('09128880004');
  const byName = async (c) => Object.fromEntries((await c.get(`${ws}/people`)).body.docs.map((d) => [d.data.name, d.data]));

  for (const c of [owner, gm]) {
    const all = await byName(c);
    assert.equal(all['پذیرش'].pay, 15000000);
    assert.equal(all['آرایشگر'].commission, 40);
  }
  const s = await byName(stylist);
  assert.equal(s['آرایشگر'].commission, 40);
  assert.equal(s['پذیرش'].pay, undefined);
  assert.equal(s['مدیر کل'].payType, undefined);
  assert.equal(s['پذیرش'].name, 'پذیرش');
  const r = await byName(reception);
  assert.equal(r['پذیرش'].pay, 15000000);
  assert.equal(r['آرایشگر'].commission, undefined);
  assert.equal(r['آرایشگر'].pay, undefined);
});

test('cancellations, returns and big discounts need a manager', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  const waiter = new Client();
  const seller = new Client();
  await owner.login('09125550801');
  const cafe = `workspaces/${(await owner.add('workspaces', { name: 'کافه تأیید', type: 'cafe' })).body.id}`;
  const wid = (await owner.add(`${cafe}/people`, { name: 'گارسون', role: 'waiter', phone: '09125550802' })).body.id;
  await waiter.login('09125550802');
  const order = async (extra) => (await waiter.add(`${cafe}/forders`, { date: '2026-12-16', items: [{ name: 'لاته', qty: 1, price: 100000 }], status: 'ثبت‌شده', ...extra })).body.id;
  const get = async (c, col, id) => (await c.get(col)).body.docs.find((x) => x.id === id).data;

  // Not made and not paid: the waiter cancels it alone, as before.
  const o1 = await order();
  assert.equal((await waiter.patch(`${cafe}/forders/${o1}`, { status: 'لغو' })).status, 200);
  // Paid: the waiter can only ask.
  const o2 = await order({ paid: true, pay: 'نقد' });
  const direct = await waiter.patch(`${cafe}/forders/${o2}`, { status: 'لغو' });
  assert.equal(direct.status, 403);
  assert.equal(direct.body.error, 'needs_approval');
  assert.equal((await waiter.patch(`${cafe}/forders/${o2}`, { req: { kind: 'cancel', reason: 'مشتری رفت', by: 'someone', at: 1 } })).status, 200);
  const asked = (await get(owner, `${cafe}/forders`, o2)).req;
  assert.equal(asked.kind, 'cancel');
  assert.equal(asked.by, wid);
  assert.ok(asked.at > 1);
  assert.equal((await waiter.patch(`${cafe}/forders/${o2}`, { req: { kind: 'refund' } })).status, 400);
  // The owner approves: the order is cancelled and the request is cleared.
  assert.equal((await owner.patch(`${cafe}/forders/${o2}`, { status: 'لغو' })).status, 200);
  const done = await get(owner, `${cafe}/forders`, o2);
  assert.equal(done.status, 'لغو');
  assert.equal(done.req, null);
  // A request can be turned down by the owner, or taken back by whoever asked, but not cleared by others.
  const o3 = await order({ paid: true, pay: 'کارت' });
  await waiter.patch(`${cafe}/forders/${o3}`, { req: { kind: 'cancel' } });
  assert.equal((await waiter.patch(`${cafe}/forders/${o3}`, { req: null })).status, 200);
  await waiter.patch(`${cafe}/forders/${o3}`, { req: { kind: 'cancel' } });
  assert.equal((await owner.patch(`${cafe}/forders/${o3}`, { req: null })).status, 200);
  assert.equal((await get(owner, `${cafe}/forders`, o3)).status, 'ثبت‌شده');

  // A shop: the seller gives up to 10% off alone; more needs a manager. Returns are asked for.
  const owner2 = new Client();
  await owner2.login('09125550803');
  const shop = `workspaces/${(await owner2.add('workspaces', { name: 'فروشگاه تأیید', type: 'retail' })).body.id}`;
  await owner2.add(`${shop}/people`, { name: 'فروشنده', role: 'seller', phone: '09125550804' });
  await seller.login('09125550804');
  const pid = (await owner2.add(`${shop}/products`, { name: 'کیف', price: 1000000, stock: 5 })).body.id;
  const sell = (c, discount) => c.add(`${shop}/rsales`, { date: '2026-12-16', items: [{ pid, qty: 1 }], method: 'نقد', discount });
  const s1 = await sell(seller, 100000);
  assert.equal(s1.status, 200);
  const r1 = await get(owner2, `${shop}/rsales`, s1.body.id);
  assert.equal(r1.amount, 900000);
  assert.equal(r1.gross, 1000000);
  assert.equal(r1.discount, 100000);
  assert.equal((await sell(seller, 150000)).body.error, 'discount_limit');
  assert.equal((await sell(owner2, 150000)).status, 200);
  assert.equal((await sell(owner2, 2000000)).status, 400);
  await owner2.patch(shop, { discountMax: 20 });
  assert.equal((await sell(seller, 150000)).status, 200);
  // The amount and discount of a recorded sale do not change.
  await owner2.patch(`${shop}/rsales/${s1.body.id}`, { discount: 0, amount: 1 });
  assert.equal((await get(owner2, `${shop}/rsales`, s1.body.id)).amount, 900000);
  assert.equal((await seller.patch(`${shop}/rsales/${s1.body.id}`, { req: { kind: 'return' } })).status, 200);
  assert.equal((await seller.call('DELETE', `/api/doc?path=${shop}/rsales/${s1.body.id}`)).status, 403);
  assert.equal((await owner2.call('DELETE', `/api/doc?path=${shop}/rsales/${s1.body.id}`)).status, 200);
});

test('deleting from the panel works even when the request says JSON without a body', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  await owner.login('09125550901');
  const ws = `workspaces/${(await owner.add('workspaces', { name: 'حذف', type: 'cafe' })).body.id}`;
  const t = await owner.add(`${ws}/tasks`, { title: 'x' });
  const r = await fetch(`${BASE}/api/doc?path=${encodeURIComponent(`${ws}/tasks/${t.body.id}`)}`, {
    method: 'DELETE', headers: { cookie: owner.cookie, 'x-smarto': '1', 'content-type': 'application/json' },
  });
  assert.equal(r.status, 200);
  assert.equal((await owner.get(`${ws}/tasks`)).body.docs.length, 0);
  // Broken JSON is still refused.
  const bad = await fetch(`${BASE}/api/col`, { method: 'POST', headers: { cookie: owner.cookie, 'x-smarto': '1', 'content-type': 'application/json' }, body: '{nope' });
  assert.equal(bad.status, 400);
});

test('closing the till: the server works out what should be in the drawer', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  const cashier = new Client();
  const waiter = new Client();
  await owner.login('09125550701');
  const w = await owner.add('workspaces', { name: 'کافه صندوق', type: 'cafe' });
  const ws = `workspaces/${w.body.id}`;
  await owner.add(`${ws}/people`, { name: 'صندوقدار', role: 'cashier', phone: '09125550702' });
  await owner.add(`${ws}/people`, { name: 'گارسون', role: 'waiter', phone: '09125550703' });
  await cashier.login('09125550702');
  await waiter.login('09125550703');
  const day = new Date(Date.now() + 3.5 * 3600e3).toISOString().slice(0, 10);
  const order = (items, extra) => owner.add(`${ws}/forders`, { date: day, items, status: 'تحویل‌شده', ...extra });
  await order([{ name: 'لاته', qty: 2, price: 100000 }], { paid: true, pay: 'نقد' });
  await order([{ name: 'کیک', qty: 1, price: 150000 }], { paid: true, pay: 'کارت' });
  await order([{ name: 'آب', qty: 1, price: 20000 }], { paid: false });
  await order([{ name: 'چای', qty: 1, price: 50000 }], { paid: true, pay: 'نقد', status: 'لغو' });
  await order([{ name: 'دمنوش', qty: 1, price: 30000 }], { paid: true, pay: 'نقد', date: '2020-01-01' });

  // A waiter does not close the till; the cashier does, and cannot make up the numbers.
  assert.equal((await waiter.add(`${ws}/closings`, { counted: 1 })).status, 403);
  const c = await cashier.add(`${ws}/closings`, { date: day, counted: 190000, expected: { 'نقد': 190000 }, diff: 0, note: 'کم بود' });
  assert.equal(c.status, 200);
  const row = (await owner.get(`${ws}/closings`)).body.docs[0].data;
  assert.deepEqual(row.expected, { 'نقد': 200000, 'کارت': 150000 });
  assert.equal(row.cash, 200000);
  assert.equal(row.counted, 190000);
  assert.equal(row.diff, -10000);
  assert.equal(row.total, 350000);
  assert.equal(row.count, 2);
  assert.equal(row.note, 'کم بود');
  // Fixed once made; only a manager deletes it. Old days cannot be closed.
  assert.equal((await cashier.patch(`${ws}/closings/${c.body.id}`, { counted: 200000 })).status, 403);
  assert.equal((await cashier.call('DELETE', `/api/doc?path=${ws}/closings/${c.body.id}`)).status, 403);
  assert.equal((await cashier.add(`${ws}/closings`, { date: '2020-01-01', counted: 30000 })).status, 400);
  assert.equal((await owner.call('DELETE', `/api/doc?path=${ws}/closings/${c.body.id}`)).status, 200);
  // Businesses without a till have no closings.
  const stylist = new Client();
  await stylist.login('09125550704');
  const salon = await stylist.add('workspaces', { name: 'سالن', type: 'salon' });
  assert.equal((await stylist.add(`workspaces/${salon.body.id}/closings`, { counted: 1 })).status, 400);
});

test('the server checks amounts and dates, and makes a new business all at once', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  const me = await owner.login('09125550401');
  const mk = (ws, docs) => owner.call('POST', '/api/business', { ws, docs });
  // A bad record anywhere means nothing is made.
  const bad = await mk({ name: 'نیمه‌کاره', type: 'cafe' }, [
    { col: 'people', data: { name: 'مالک', role: 'owner', uid: me.id } },
    { col: 'menu', data: { name: 'لاته', price: 'گران' } },
  ]);
  assert.equal(bad.status, 400);
  assert.equal(bad.body.field, 'price');
  assert.equal((await mk({ name: 'نیمه‌کاره', type: 'cafe' }, [{ col: 'secrets', data: {} }])).status, 400);
  assert.equal((await owner.get('workspaces')).body.docs.filter((x) => x.data.ownerUid === me.id).length, 0);

  const r = await mk({ name: 'کافه یکجا', type: 'cafe', plan: 'vip' }, [
    { col: 'people', data: { name: 'مالک', role: 'owner', uid: me.id } },
    { col: 'people', data: { name: 'سارا', role: 'waiter', uid: 'someone-else' } },
    { col: 'menu', data: { name: 'لاته', price: '۱۲۰٬۰۰۰' } },
    { col: 'tasks', data: { title: 'شروع', from: '$0', to: '$0', due: '2026-01-01' } },
  ]);
  assert.equal(r.status, 200);
  const ws = `workspaces/${r.body.id}`;
  assert.equal(r.body.ws.ownerUid, me.id);
  assert.equal(r.body.ws.plan, undefined);
  assert.ok(r.body.ws.createdAt > 0);
  const people = (await owner.get(`${ws}/people`)).body.docs;
  assert.equal(people.find((x) => x.data.role === 'owner').data.uid, me.id);
  assert.equal(people.find((x) => x.data.name === 'سارا').data.uid, undefined);
  assert.equal((await owner.get(`${ws}/menu`)).body.docs[0].data.price, 120000);
  const task = (await owner.get(`${ws}/tasks`)).body.docs[0].data;
  assert.equal(task.from, r.body.ids[0]);
  assert.equal(task.to, r.body.ids[0]);
  // The second panel follows the same rule as before: it needs a Pro panel.
  assert.equal((await mk({ name: 'دومی', type: 'cafe' }, [])).body.error, 'multi_needs_pro');

  // Amounts typed as text become numbers; text, broken dates and huge values are refused.
  const sale = await owner.add(`${ws}/costs`, { title: 'شیر', amount: '۴۵,۰۰۰', date: '2026-02-03' });
  assert.equal(sale.status, 200);
  assert.equal((await owner.get(`${ws}/costs`)).body.docs[0].data.amount, 45000);
  assert.equal((await owner.add(`${ws}/costs`, { title: 'x', amount: 'زیاد' })).body.field, 'amount');
  assert.equal((await owner.add(`${ws}/costs`, { title: 'x', amount: 1e15 })).status, 400);
  assert.equal((await owner.add(`${ws}/costs`, { title: 'x', amount: 1, date: '1404/11/14' })).body.field, 'date');
  assert.equal((await owner.add(`${ws}/costs`, { title: 'x'.repeat(6000), amount: 1 })).body.field, 'title');
  assert.equal((await owner.patch(`${ws}/costs/${sale.body.id}`, { amount: { $gt: 1 } })).status, 400);
  assert.equal((await owner.add(`${ws}/costs`, { title: 'خالی', amount: '' })).status, 200);
});

test('settings that would make the live site unsafe stop the start', async () => {
  const { checkConfig } = await import('../server/config.js');
  const prod = { NODE_ENV: 'production', DATABASE_URL: 'x', ADMIN_PHONE: '0912', KAVENEGAR_API_KEY: 'k', KAVENEGAR_TEMPLATE: 't', KAVENEGAR_SENDER: 's' };
  assert.equal(checkConfig({ ...prod }).errors.length, 1);
  assert.equal(checkConfig({ ...prod, SESSION_SECRET: 'dev-secret' }).errors.length, 1);
  assert.deepEqual(checkConfig({ ...prod, SESSION_SECRET: 'a'.repeat(40) }), { errors: [], warnings: [] });
  assert.equal(checkConfig({ ...prod, SESSION_SECRET: 'short-but-set' }).warnings.length, 1);
  assert.equal(checkConfig({ ...prod, SESSION_SECRET: 'a'.repeat(40), PORT: 'abc' }).errors.length, 1);
  // Outside production nothing stops the start; the missing pieces are warnings.
  const dev = checkConfig({ DATABASE_URL: 'x' });
  assert.equal(dev.errors.length, 0);
  assert.ok(dev.warnings.length >= 3);
});

test('what Pro adds is locked on the server, not only hidden in the panel', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  const admin = await adminClient();
  await owner.login('09125550501');
  const cafe = await owner.add('workspaces', { name: 'کافه پایه', type: 'cafe', costTarget: 30 });
  const ws = `workspaces/${cafe.body.id}`;
  const wsDoc = async (c = owner) => (await c.get('workspaces')).body.docs.find((x) => x.id === cafe.body.id).data;
  assert.equal((await wsDoc()).costTarget, undefined);
  // Recipes (cost control) are not stored on the basic plan.
  const m = await owner.add(`${ws}/menu`, { name: 'لاته', price: 100000, recipe: [{ iid: 'x', qty: 1 }] });
  assert.equal(m.status, 200);
  assert.equal((await owner.get(`${ws}/menu`)).body.docs[0].data.recipe, undefined);
  const r = await owner.patch(`${ws}/menu/${m.body.id}`, { recipe: [{ iid: 'x', qty: 1 }], updatedAt: 1 });
  assert.equal(r.status, 403);
  assert.equal(r.body.error, 'plan_required');
  // Panel settings of the Pro pages: refused alone, dropped beside other changes.
  assert.equal((await owner.patch(ws, { costTarget: 25 })).body.error, 'plan_required');
  assert.equal((await owner.patch(ws, { name: 'کافه پایه ۲', capRate: 4 })).status, 200);
  assert.equal((await wsDoc()).capRate, undefined);
  assert.equal((await wsDoc()).name, 'کافه پایه ۲');

  // On Pro they work, and they are kept if the plan goes back to basic, just not shown.
  await admin.patch(ws, { plan: 'pro' });
  assert.equal((await owner.patch(`${ws}/menu/${m.body.id}`, { recipe: [{ iid: 'x', qty: 2 }], updatedAt: 2 })).status, 200);
  assert.equal((await owner.patch(ws, { costTarget: 25 })).status, 200);
  assert.deepEqual((await owner.get(`${ws}/menu`)).body.docs[0].data.recipe, [{ iid: 'x', qty: 2 }]);
  await admin.patch(ws, { plan: 'basic' });
  assert.equal((await owner.get(`${ws}/menu`)).body.docs[0].data.recipe, undefined);
  assert.deepEqual((await admin.get(`${ws}/menu`)).body.docs[0].data.recipe, [{ iid: 'x', qty: 2 }]);
  // A basic-plan edit of other fields keeps the stored recipe for when Pro comes back.
  assert.equal((await owner.patch(`${ws}/menu/${m.body.id}`, { price: 120000 })).status, 200);
  await admin.patch(ws, { plan: 'vip' });
  assert.deepEqual((await owner.get(`${ws}/menu`)).body.docs[0].data.recipe, [{ iid: 'x', qty: 2 }]);
});

test('advertising SMS skip customers who opted out', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  const admin = await adminClient();
  await owner.login('09125550601');
  const w = await owner.add('workspaces', { name: 'کافه لغو', type: 'cafe' });
  const ws = `workspaces/${w.body.id}`;
  await admin.patch(ws, { plan: 'pro', smsQuota: 50 });
  const m = await owner.add(`${ws}/members`, { name: 'رضا', phone: '09125550611', noPromo: true });
  assert.equal(m.status, 200);
  const to = [{ phone: '09125550611' }, { phone: '09125550612' }, { phone: '09125550613' }];
  const send = (kind) => owner.call('POST', '/api/sms', { ws: w.body.id, text: 'تخفیف امروز', kind, to });
  let r = await send('promo');
  assert.equal(r.body.count, 2);
  assert.equal(r.body.skipped, 1);
  // A reply of «لغو۱۱» to the line, passed on by Kavenegar, opts the phone out of every business.
  const inbound = (q) => new Client().call('GET', '/api/sms/inbound?' + new URLSearchParams(q), null, { csrf: false });
  assert.equal((await inbound({ secret: 'wrong', from: '09125550612', message: 'لغو۱۱' })).status, 404);
  assert.equal((await inbound({ secret: 'inbound-test', from: '09125550612', message: 'سلام' })).status, 200);
  assert.equal((await send('promo')).body.skipped, 1);
  const form = await fetch(`${BASE}/api/sms/inbound?secret=inbound-test`, {
    method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ from: '+989125550612', message: 'لغو11', to: '1000', messageid: '1' }),
  });
  assert.equal(form.status, 200);
  r = await send('promo');
  assert.equal(r.body.count, 1);
  assert.equal(r.body.skipped, 2);
  // Service messages (a receipt, a reminder) still go to everyone.
  assert.equal((await send('service')).body.count, 3);
  // Nobody left to advertise to.
  const only = await owner.call('POST', '/api/sms', { ws: w.body.id, text: 'x', kind: 'promo', to: to.slice(0, 2) });
  assert.equal(only.body.error, 'all_opted_out');
});

test("a panel's logo and colour: the logo on every plan, the colour on Pro and VIP", { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const owner = new Client();
  const admin = await adminClient();
  await owner.login('09125550601');
  const w = await owner.add('workspaces', { name: 'املاک لوگودار', type: 'realestate' });
  const ws = `workspaces/${w.body.id}`;
  const wsDoc = async () => (await owner.get('workspaces')).body.docs.find((x) => x.id === w.body.id).data;
  const logo = 'data:image/png;base64,iVBORw0KGgo=';
  assert.equal((await owner.patch(ws, { logo })).status, 200);
  assert.equal((await wsDoc()).logo, logo);
  // Only small raster images: SVG and other strings are refused.
  assert.equal((await owner.patch(ws, { logo: 'data:image/svg+xml;base64,PHN2Zz4=' })).body.error, 'bad_logo');
  assert.ok((await owner.patch(ws, { logo: 'data:image/png;base64,' + 'A'.repeat(160000) })).status >= 400);
  // The colour is a Pro field.
  assert.equal((await owner.patch(ws, { brandColor: '#1d5fa8' })).body.error, 'plan_required');
  await admin.patch(ws, { plan: 'pro' });
  assert.equal((await owner.patch(ws, { brandColor: 'red' })).body.error, 'bad_color');
  assert.equal((await owner.patch(ws, { brandColor: '#1D5FA8' })).status, 200);
  assert.equal((await wsDoc()).brandColor, '#1d5fa8');
  assert.equal((await owner.patch(ws, { logo: '', brandColor: '' })).status, 200);
  assert.equal((await wsDoc()).logo, '');
  // An owner cannot make their panel a hidden sample.
  await owner.patch(ws, { unlisted: true, example: true });
  assert.equal((await wsDoc()).unlisted, undefined);
});

test('private demos open only from their link and cannot be changed', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const admin = await adminClient();
  const anon = new Client();
  const user = new Client();
  await user.login('09125550602');
  const logo = 'data:image/png;base64,iVBORw0KGgo=';
  assert.equal((await user.call('POST', '/api/admin/demo', { from: 'realestate1', name: 'x' })).status, 403);
  assert.equal((await admin.call('POST', '/api/admin/demo', { from: 'nope', name: 'x' })).body.error, 'bad_sample');
  const r = await admin.call('POST', '/api/admin/demo', { from: 'realestate1', name: 'املاک مرکزی کیش', logo, brandColor: '#0f766e' });
  assert.equal(r.status, 200);
  const id = r.body.id;
  assert.match(id, /^d[A-Za-z0-9]{16}$/);
  // Not listed for visitors or users, but the link opens it with all of the sample's records.
  assert.ok(!(await anon.get('workspaces')).body.docs.some((x) => x.id === id));
  assert.ok(!(await user.get('workspaces')).body.docs.some((x) => x.id === id));
  const d = await anon.call('GET', `/api/demo/${id}`);
  assert.equal(d.status, 200);
  assert.equal(d.body.data.name, 'املاک مرکزی کیش');
  assert.equal(d.body.data.logo, logo);
  assert.equal(d.body.data.unlisted, true);
  const src = (await anon.get('workspaces/realestate1/listings')).body.docs.length;
  assert.ok(src > 0);
  assert.equal((await anon.get(`workspaces/${id}/listings`)).body.docs.length, src);
  // Read-only, like every sample.
  assert.equal((await user.add(`workspaces/${id}/tasks`, { title: 'x' })).status, 403);
  assert.equal((await user.patch(`workspaces/${id}`, { name: 'y' })).status, 403);
  // Real panels are not opened by the demo link.
  const own = await user.add('workspaces', { name: 'پنل واقعی', type: 'cafe' });
  assert.equal((await anon.call('GET', `/api/demo/${own.body.id}`)).status, 404);
  // The admin sees it and removes it with its records.
  assert.ok((await admin.call('GET', '/api/admin/overview')).body.workspaces.find((x) => x.id === id).unlisted);
  assert.equal((await admin.call('DELETE', `/api/admin/demo?id=${id}`)).status, 200);
  // A hidden template sample (Kish real estate) is a demo source but is itself not listed.
  assert.ok(!(await anon.get('workspaces')).body.docs.some((x) => x.id === 'realestatekish'));
  const k = await admin.call('POST', '/api/admin/demo', { from: 'realestatekish', name: 'املاک کیش' });
  assert.equal(k.status, 200);
  const kd = (await anon.call('GET', `/api/demo/${k.body.id}`)).body.data;
  assert.equal(kd.template, undefined);
  assert.ok((await anon.get(`workspaces/${k.body.id}/listings`)).body.docs.some((x) => x.data.region === 'میرمهنا'));
  assert.equal((await anon.call('GET', `/api/demo/${id}`)).status, 404);
  assert.equal((await admin.get(`workspaces/${id}/listings`)).body.docs?.length || 0, 0);
});

test('signing in to Gymet with a Modiret account', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const c = new Client();
  const state = 'abcdefghijklmnop1234';
  // the page itself is served; the token needs a signed-in account and a proper state
  const page = await fetch(BASE + '/sso/gymet?state=' + state);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /sso\.js/);
  assert.equal((await c.call('POST', '/api/sso/gymet', { state })).status, 401);
  await c.login('09127778888');
  assert.equal((await c.call('POST', '/api/sso/gymet', { state: 'short' })).status, 400);
  assert.equal((await c.call('POST', '/api/sso/gymet', { state }, { csrf: false })).status, 403);
  const r = await c.call('POST', '/api/sso/gymet', { state });
  assert.equal(r.status, 200);
  assert.ok(r.body.url.startsWith('https://gymet.test/app/#sso='));
  const [body, sig] = r.body.url.split('#sso=')[1].split('.');
  assert.equal(sig, crypto.createHmac('sha256', SSO_SECRET).update(body).digest('base64url'));
  const p = JSON.parse(Buffer.from(body, 'base64url').toString());
  assert.equal(p.aud, 'gymet');
  assert.equal(p.phone, '09127778888');
  assert.equal(p.pv, true); // signed in with an SMS code, so the phone is proven
  assert.equal(p.state, state);
  assert.ok(p.exp > Date.now() && p.exp - Date.now() <= 120000);
  assert.ok(p.sub && p.jti);
});
