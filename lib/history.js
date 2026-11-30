const KEY = 'kviz_history';
const LIMIT = 20;

export function readHistory() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function addScore(entry) {
  if (typeof window === 'undefined') return [];
  const list = [entry, ...readHistory()].slice(0, LIMIT);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* historie nesmí rozbít kvíz */
  }
  return list;
}
