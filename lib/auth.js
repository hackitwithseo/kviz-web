import { createHmac, timingSafeEqual } from 'node:crypto';

export const ADMIN_COOKIE = 'kviz_admin';

function secret() {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    `kviz:${process.env.ADMIN_PASSWORD || 'rlly123'}:${process.env.SUPABASE_ANON_KEY || 'local'}`
  );
}

export function makeToken() {
  return createHmac('sha256', secret())
    .update(`admin:${process.env.ADMIN_PASSWORD || 'rlly123'}`)
    .digest('hex');
}

export function checkCredentials(username, password) {
  const expectedUser = process.env.ADMIN_USERNAME || 'admin';
  const expectedPass = process.env.ADMIN_PASSWORD || 'rlly123';
  return username === expectedUser && password === expectedPass;
}

export function isLoggedIn(token) {
  if (!token) return false;
  const expected = makeToken();
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
