'use client';

import { useEffect, useState } from 'react';
import { readHistory } from '@/lib/history';
import { ANSWER_FORMATS, modeLabel } from '@/lib/questions';

function formatDate(value) {
  try {
    return new Date(value).toLocaleString('cs-CZ', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

export default function PastScores() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (open) setItems(readHistory());
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="ghost small scores-toggle"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
      >
        {open ? 'Skrýt minulá skóre' : 'Moje minulá skóre'}
      </button>

      {open && (
        <div className="scores-panel">
          {items.length === 0 ? (
            <p className="scores-empty">Zatím tu žádné skóre není – tohle je tvůj první kvíz.</p>
          ) : (
            <ul className="scores-list">
              {items.map((item, index) => (
                <li key={`${item.at}-${index}`}>
                  <span>
                    <span className="scores-value">{item.percent} %</span>
                    <br />
                    <span className="scores-sub">
                      {item.correct} / {item.total} · {modeLabel(item.mode)} ·{' '}
                      {ANSWER_FORMATS.find((f) => f.id === item.format)?.label || 'Mix'}
                    </span>
                  </span>
                  <span className="scores-when">{formatDate(item.at)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </>
  );
}
