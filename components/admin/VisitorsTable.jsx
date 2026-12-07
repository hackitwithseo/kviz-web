'use client';

import styles from '@/app/admin/admin.module.css';

export default function VisitorsTable({ people, formatDate, onDelete, busyId }) {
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
          {people.length === 0 && (
            <tr>
              <td colSpan={10} className={`${styles.empty} ${styles.wideCell}`}>
                Zatím žádná data.
              </td>
            </tr>
          )}
          {people.map((person) => (
            <tr key={person.ids.join('|')}>
              <td data-label="Jméno" className={styles.mainCell}>
                <strong>{person.name || 'Anonym'}</strong>
                <br />
                {person.merged ? (
                  <small className={styles.merged}>
                    {person.ids.length}× zařízení, spojeno podle jména
                  </small>
                ) : (
                  <small className="mono">{person.visitorId.slice(0, 8)}</small>
                )}
              </td>
              <td data-label="Návštěvy">{person.visits}</td>
              <td data-label="Kvízy">{person.sessions}</td>
              <td data-label="Otázky">{person.answers}</td>
              <td data-label="Úspěšnost">{person.accuracy} %</td>
              <td data-label="Hodnocení">
                {person.avgStars ? (
                  <>
                    {Number(person.avgStars).toFixed(1)} / 5{' '}
                    <small className={styles.muted}>({person.ratings})</small>
                  </>
                ) : (
                  '—'
                )}
              </td>
              <td data-label="Poslední aktivita">{formatDate(person.lastSeen)}</td>
              <td data-label="Zařízení">{person.device || '—'}</td>
              <td data-label="Země">{person.country || '—'}</td>
              <td data-label="Akce" className={styles.actionCell}>
                <button
                  type="button"
                  className={styles.danger}
                  disabled={person.ids.includes(busyId)}
                  onClick={() => onDelete(person)}
                >
                  {person.ids.includes(busyId) ? 'Mažu…' : 'Smazat'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
