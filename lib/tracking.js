const VISITOR_KEY = 'kviz_visitor_id';

export function getVisitorId() {
  if (typeof window === 'undefined') return null;
  let id = window.localStorage.getItem(VISITOR_KEY);
  if (!id) {
    id =
      window.crypto && window.crypto.randomUUID
        ? window.crypto.randomUUID()
        : `v-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    window.localStorage.setItem(VISITOR_KEY, id);
  }
  return id;
}

export function track(payload) {
  if (typeof window === 'undefined') return;
  const body = JSON.stringify({ ...payload, visitorId: payload.visitorId || getVisitorId() });
  try {
    if (navigator.sendBeacon) {
      navigator.sendBeacon('/api/track', new Blob([body], { type: 'application/json' }));
      return;
    }
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* měření nesmí nikdy rozbít kvíz */
  }
}
