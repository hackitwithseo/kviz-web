import { cookies } from 'next/headers';
import { ADMIN_COOKIE, isLoggedIn } from '@/lib/auth';
import { sbRpc } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request) {
  const store = await cookies();
  if (!isLoggedIn(store.get(ADMIN_COOKIE)?.value)) {
    return Response.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }

  const visitorId = String(body.visitorId || '').trim();
  if (visitorId.length < 4) {
    return Response.json({ ok: false, error: 'missing_visitor' }, { status: 400 });
  }

  try {
    const data = await sbRpc('qz_delete_visitor', {
      pass: process.env.ADMIN_PASSWORD || 'rlly123',
      visitor: visitorId,
    });
    if (!data || data.ok === false) {
      return Response.json({ ok: false, error: 'delete_failed' }, { status: 500 });
    }
    return Response.json(data, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('[admin-delete]', error);
    return Response.json({ ok: false, error: 'server_error' }, { status: 500 });
  }
}
