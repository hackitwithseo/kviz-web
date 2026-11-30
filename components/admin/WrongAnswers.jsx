'use client';

import { useState } from 'react';
import styles from '@/app/admin/admin.module.css';

export default function WrongAnswers({ session }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState(null);
  const count = Math.max(0, (Number(session.answered) || 0) - (Number(session.correct) || 0));

  async function toggle() {
    const next = !open;
    setOpen(next);
    if (!next || items !== null || loading) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/wrong?session=${encodeURIComponent(session.id)}`, {
        cache: 'no-store',
      });
      const json = await res.json().catch(() => ({}));
      setItems(Array.isArray(json.items) ? json.items : []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.wrong}>
      <button type="button" className={styles.wrongToggle} onClick={toggle} aria-expanded={open}>
        {count === 0 ? 'bez chyb' : `${count} chyb`} <span aria-hidden>{open ? '▲' : '▼'}</span>
      </button>
      {open && (
        <div className={styles.wrongList}>
          {loading && <p className={styles.wrongEmpty}>Načítám…</p>}
          {!loading && items && items.length === 0 && (
            <p className={styles.wrongEmpty}>Žádné špatné odpovědi 🎉</p>
          )}
          {items &&
            items.map((item, index) => (
              <div key={`${item.questionId}-${index}`} className={styles.wrongItem}>
                <strong>{item.question || `Otázka ${item.questionId ?? '?'}`}</strong>
                <span>
                  Odpověď: <b className={styles.badText}>{item.chosen || '—'}</b>
                </span>
                <span>
                  Správně: <b className={styles.okText}>{item.correct || '—'}</b>
                </span>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
