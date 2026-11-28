import { cookies } from 'next/headers';
import { ADMIN_COOKIE, isLoggedIn } from '@/lib/auth';
import { sbRpc } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const store = await cookies();
  if (!isLoggedIn(store.get(ADMIN_COOKIE)?.value)) {
    return Response.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }

  try {
    const data = await sbRpc('qz_admin_data', {
      pass: process.env.ADMIN_PASSWORD || 'rlly123',
    });
    if (!data || data.ok === false) {
      return Response.json({ ok: false, error: 'data_unavailable' }, { status: 500 });
    }
    return Response.json(data, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('[admin-data]', error);
    return Response.json({ ok: false, error: 'server_error' }, { status: 500 });
  }
}
