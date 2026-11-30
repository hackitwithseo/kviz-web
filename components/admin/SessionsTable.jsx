'use client';

import styles from '@/app/admin/admin.module.css';
import { modeLabel } from '@/app/admin/format';
import WrongAnswers from './WrongAnswers';

export default function SessionsTable({ sessions, formatDate, formatDuration }) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Kdo</th>
            <th>Režim</th>
            <th>Body</th>
            <th>Čas</th>
            <th>Stav</th>
            <th>Kdy</th>
            <th>Chyby</th>
          </tr>
        </thead>
        <tbody>
          {sessions.length === 0 && (
            <tr>
              <td colSpan={7} className={`${styles.empty} ${styles.wideCell}`}>
                Zatím žádný kvíz.
              </td>
            </tr>
          )}
          {sessions.map((session) => (
            <tr key={session.id}>
              <td data-label="Kdo" className={styles.mainCell}>
                {session.name || 'Anonym'}
              </td>
              <td data-label="Režim">{modeLabel(session.mode)}</td>
              <td data-label="Body">
                {session.correct} / {session.questionCount}
              </td>
              <td data-label="Čas">{formatDuration(session.durationMs)}</td>
              <td data-label="Stav">
                <span className={session.finished ? 'tag tag-ok' : 'tag'}>
                  {session.finished ? 'dokončeno' : 'nedokončeno'}
                </span>
              </td>
              <td data-label="Kdy">{formatDate(session.startedAt)}</td>
              <td data-label="Chyby" className={styles.actionCell}>
                {session.finished ? (
                  <WrongAnswers session={session} />
                ) : (
                  <span className={styles.muted}>—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
