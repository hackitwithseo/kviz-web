import { ADMIN_COOKIE, checkCredentials, makeToken } from '@/lib/auth';

export const runtime = 'nodejs';

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  const username = String(body.username || '').trim();
  const password = String(body.password || '');

  if (!checkCredentials(username, password)) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return Response.json({ ok: false, error: 'Špatné jméno nebo heslo.' }, { status: 401 });
  }

  const response = Response.json({ ok: true });
  response.headers.append(
    'Set-Cookie',
    `${ADMIN_COOKIE}=${makeToken()}; Path=/; HttpOnly; SameSite=Lax; Max-Age=28800${
      process.env.NODE_ENV === 'production' ? '; Secure' : ''
    }`,
  );
  return response;
}
