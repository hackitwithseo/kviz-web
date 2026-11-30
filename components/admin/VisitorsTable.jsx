'use client';

import styles from '@/app/admin/admin.module.css';

export default function VisitorsTable({ visitors, formatDate, onDelete, busyId }) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Jméno</th>
            <th>Návštěvy</th>
            <th>Kvízy</th>
            <th>Otázky</th>
            <th>Úspěšnost</th>
            <th>Hodnocení</th>
            <th>Poslední aktivita</th>
            <th>Zařízení</th>
            <th>Země</th>
            <th>Akce</th>
          </tr>
        </thead>
        <tbody>
          {visitors.length === 0 && (
            <tr>
              <td colSpan={10} className={`${styles.empty} ${styles.wideCell}`}>
                Zatím žádná data.
              </td>
            </tr>
          )}
          {visitors.map((visitor) => (
            <tr key={visitor.visitorId}>
              <td data-label="Jméno" className={styles.mainCell}>
                <strong>{visitor.name || 'Anonym'}</strong>
                <br />
                <small className="mono">{visitor.visitorId.slice(0, 8)}</small>
              </td>
              <td data-label="Návštěvy">{visitor.visits}</td>
              <td data-label="Kvízy">{visitor.sessions}</td>
              <td data-label="Otázky">{visitor.answers}</td>
              <td data-label="Úspěšnost">{visitor.accuracy} %</td>
              <td data-label="Hodnocení">
                {visitor.avgStars ? (
                  <>
                    {Number(visitor.avgStars).toFixed(1)} ★ <small>({visitor.ratings})</small>
                  </>
                ) : (
                  '—'
                )}
              </td>
              <td data-label="Poslední aktivita">{formatDate(visitor.lastSeen)}</td>
              <td data-label="Zařízení">{visitor.device || '—'}</td>
              <td data-label="Země">{visitor.country || '—'}</td>
              <td data-label="Akce" className={styles.actionCell}>
                <button
                  type="button"
                  className={styles.danger}
                  disabled={busyId === visitor.visitorId}
                  onClick={() => onDelete(visitor)}
                >
                  {busyId === visitor.visitorId ? 'Mažu…' : 'Smazat'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
