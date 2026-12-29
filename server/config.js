// Checks the server's settings when it starts. A setting that would make the live site unsafe stops
// the start with a clear message in the log; one that only turns a feature off is a warning.
const WEAK = new Set(['', 'dev-secret', 'secret', 'test', 'x', 'changeme', 'password']);

export function checkConfig(env = process.env) {
  const errors = [];
  const warnings = [];
  const prod = env.NODE_ENV === 'production';
  const secret = String(env.SESSION_SECRET || '');
  if (prod && WEAK.has(secret)) errors.push('SESSION_SECRET is missing or a known test value; set a long random value (for example: openssl rand -hex 32).');
  else if (prod && secret.length < 32) warnings.push('SESSION_SECRET is shorter than 32 characters; a longer random value is safer.');
  if (!prod) warnings.push('NODE_ENV is not "production": sign-in cookies are not marked Secure. Set NODE_ENV=production on the live server.');
  if (!env.DATABASE_URL) errors.push('DATABASE_URL is not set.');
  if (!(env.ADMIN_PHONES || env.ADMIN_PHONE)) warnings.push('ADMIN_PHONE is not set: nobody can open the admin panel.');
  if (!env.KAVENEGAR_API_KEY || !env.KAVENEGAR_TEMPLATE) warnings.push('KAVENEGAR_API_KEY or KAVENEGAR_TEMPLATE is not set: login codes are only written to the log, not sent by SMS.');
  if (env.KAVENEGAR_API_KEY && !env.KAVENEGAR_SENDER) warnings.push('KAVENEGAR_SENDER is not set: customer-club SMS are recorded as tests and not sent.');
  const sso = String(env.GYMET_SSO_SECRET || '');
  if (sso && sso.length < 32) warnings.push('GYMET_SSO_SECRET is shorter than 32 characters: "sign in to Gymet with Modiret" is off until it is longer.');
  for (const k of ['PORT', 'TRUST_PROXY', 'DATABASE_POOL', 'POW_BITS', 'LOGIN_IP_LIMIT']) {
    if (env[k] !== undefined && env[k] !== '' && !Number.isFinite(Number(env[k]))) errors.push(`${k} must be a number (it is "${env[k]}").`);
  }
  return { errors, warnings };
}
