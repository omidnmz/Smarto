import crypto from 'node:crypto';

// Time-based one-time codes (RFC 6238), as shown by Google Authenticator, Microsoft Authenticator
// and similar apps: 6 digits, a new one every 30 seconds, from a shared secret.

const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
export function newSecret() {
  const bytes = crypto.randomBytes(20);
  let bits = '';
  for (const b of bytes) bits += b.toString(2).padStart(8, '0');
  let out = '';
  for (let i = 0; i + 5 <= bits.length; i += 5) out += B32[parseInt(bits.slice(i, i + 5), 2)];
  return out;
}
function decode(secret) {
  let bits = '';
  for (const c of String(secret).toUpperCase().replace(/[^A-Z2-7]/g, '')) bits += B32.indexOf(c).toString(2).padStart(5, '0');
  const out = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) out.push(parseInt(bits.slice(i, i + 8), 2));
  return Buffer.from(out);
}
export function codeAt(secret, t = Date.now()) {
  const counter = Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(Math.floor(t / 30000)));
  const h = crypto.createHmac('sha1', decode(secret)).update(counter).digest();
  const o = h[h.length - 1] & 0xf;
  return String((h.readUInt32BE(o) & 0x7fffffff) % 1e6).padStart(6, '0');
}
// Accepts the current code and the ones just before and after, for clocks a little off.
export function check(secret, code, t = Date.now()) {
  const c = String(code || '').replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/\D/g, '');
  if (c.length !== 6 || !secret) return false;
  return [-1, 0, 1].some((k) => crypto.timingSafeEqual(Buffer.from(codeAt(secret, t + k * 30000)), Buffer.from(c)));
}
export const otpauthUrl = (secret, label) => `otpauth://totp/${encodeURIComponent(label)}?secret=${secret}&issuer=Modiret`;
