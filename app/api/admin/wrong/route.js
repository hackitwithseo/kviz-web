import { cookies } from 'next/headers';
import { ADMIN_COOKIE, isLoggedIn } from '@/lib/auth';
import { sbRpc } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request) {
  const store = await cookies();
  if (!isLoggedIn(store.get(ADMIN_COOKIE)?.value)) {
    return Response.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }

  const session = new URL(request.url).searchParams.get('session') || '';
  if (!session) return Response.json({ ok: true, items: [] });

  try {
    const data = await sbRpc('qz_session_wrong', {
      pass: process.env.ADMIN_PASSWORD || 'rlly123',
      session,
    });
    return Response.json(data, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('[admin-wrong]', error);
    return Response.json({ ok: false, error: 'server_error' }, { status: 500 });
  }
}
