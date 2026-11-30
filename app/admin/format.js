export function formatDate(value) {
  if (!value) return '—';
  try {
    return new Date(value).toLocaleString('cs-CZ', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return String(value);
  }
}

export function formatDuration(ms) {
  const seconds = Math.round((Number(ms) || 0) / 1000);
  if (!seconds) return '—';
  return seconds >= 60 ? `${Math.floor(seconds / 60)} min ${seconds % 60} s` : `${seconds} s`;
}

export function modeLabel(mode) {
  if (mode === 'fix') return 'Oprava chyb';
  return mode === 'easy' ? 'Jednodušší' : mode === 'hard' ? 'Těžší' : 'Mix';
}
