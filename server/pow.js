import crypto from 'node:crypto';

// An invisible check against scripts that hammer sign-up, login codes and public forms: before
// such a request the browser solves a small puzzle (about a second of hashing on a phone), which
// is nothing for one person and expensive for thousands of requests. It works in Iran, where
// Google's reCAPTCHA does not, and needs no picture or typing.
//
// A challenge is "<expires>.<random>.<signature>". The answer is a number n such that
// sha256(challenge + ":" + n) starts with `bits` zero bits. Each challenge works once.

const TTL = 5 * 60 * 1000;
export const powBits = () => {
  const v = process.env.POW_BITS;
  return v === undefined || v === '' ? 16 : Math.max(0, Math.min(24, Number(v) || 0));
};
const key = () => process.env.SESSION_SECRET || 'dev-secret';
const sign = (s) => crypto.createHmac('sha256', key()).update('pow:' + s).digest('base64url').slice(0, 22);

export function challenge(now = Date.now()) {
  const body = `${now + TTL}.${crypto.randomBytes(9).toString('base64url')}`;
  return { challenge: `${body}.${sign(body)}`, bits: powBits() };
}

function zeroBits(buf, bits) {
  let i = 0;
  for (; bits >= 8; bits -= 8, i++) if (buf[i] !== 0) return false;
  return bits === 0 || buf[i] >> (8 - bits) === 0;
}

const used = new Map();
function remember(c, exp) {
  const now = Date.now();
  if (used.size > 50000) for (const [k, t] of used) if (t < now) used.delete(k);
  used.set(c, exp);
}

// "<challenge>|<answer>" from the x-pow header. Returns true when the puzzle is solved.
export function verify(header, bits = powBits(), now = Date.now()) {
  if (bits <= 0) return true;
  const [c, n] = String(header || '').split('|');
  const parts = String(c || '').split('.');
  if (parts.length !== 3 || !/^\d{1,10}$/.test(n || '')) return false;
  const [exp, rnd, sig] = parts;
  const body = `${exp}.${rnd}`;
  const good = sign(body);
  if (sig.length !== good.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good))) return false;
  if (Number(exp) < now || used.has(c)) return false;
  if (!zeroBits(crypto.createHash('sha256').update(`${c}:${n}`).digest(), bits)) return false;
  remember(c, Number(exp));
  return true;
}

// Route option: refuse the request unless the puzzle is solved. The refusal carries a fresh
// challenge so the page can solve it and send the request again.
export const needPow = {
  preHandler: async (req, reply) => {
    if (verify(req.headers['x-pow'])) return;
    return reply.code(428).send({ error: 'pow_required', ...challenge() });
  },
};

export function powRoutes(app) {
  app.get('/api/pow', async () => challenge());
}
