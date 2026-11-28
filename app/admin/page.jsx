'use client';

import { useCallback, useEffect, useState } from 'react';

function formatDate(value) {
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

function formatDuration(ms) {
  const seconds = Math.round((Number(ms) || 0) / 1000);
  if (!seconds) return '—';
  return seconds >= 60 ? `${Math.floor(seconds / 60)} min ${seconds % 60} s` : `${seconds} s`;
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(null);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/data', { cache: 'no-store' });
      if (res.status === 401) {
        setAuthed(false);
        return;
      }
      const json = await res.json();
      if (!res.ok || json.ok === false) {
        setError('Data se nepodařilo načíst. Zkus to znovu.');
        setAuthed(true);
        return;
      }
      setError('');
      setData(json);
      setAuthed(true);
    } catch {
      setError('Data se nepodařilo načíst. Zkus to znovu.');
      setAuthed(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!authed) return undefined;
    const timer = setInterval(load, 30000);
    return () => clearInterval(timer);
  }, [authed, load]);

  async function login(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        setError(json.error || 'Přihlášení se nepovedlo.');
        return;
      }
      setPassword('');
      await load();
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    setAuthed(false);
    setData(null);
  }

  if (authed === null) {
    return (
      <main className="shell">
        <div className="card narrow-card">
          <p className="hint">Načítám…</p>
        </div>
      </main>
    );
  }

  if (!authed) {
    return (
      <main className="shell">
        <div className="glow glow-a" />
        <form className="card narrow-card" onSubmit={login}>
          <span className="pill">Admin</span>
          <h1>Přihlášení</h1>
          <p className="lead">Přístup k přehledu návštěv, aktivity a hodnocení.</p>

          <label className="field">
            <span>Jméno</span>
            <input value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" />
          </label>
          <label className="field">
            <span>Heslo</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
            />
          </label>

          {error && <p className="error">{error}</p>}

          <button type="submit" className="primary" disabled={busy}>
            {busy ? 'Přihlašuji…' : 'Přihlásit se'}
          </button>
          <p className="footnote">
            <a href="/">← Zpět na kvíz</a>
          </p>
        </form>
      </main>
    );
  }

  const totals = data?.totals || {};
  const visitors = data?.visitors || [];
  const sessions = data?.sessions || [];
  const ratings = data?.ratings || [];

  return (
    <main className="shell wide">
      <header className="admin-head">
        <div>
          <span className="pill">Admin panel</span>
          <h1>Přehled návštěvnosti</h1>
          <p className="hint">Aktualizace každých 30 sekund · {formatDate(data?.generatedAt)}</p>
        </div>
        <div className="admin-actions">
          <button type="button" className="ghost small" onClick={load}>
            Obnovit
          </button>
          <button type="button" className="ghost small" onClick={logout}>
            Odhlásit
          </button>
        </div>
      </header>

      {error && <p className="error">{error}</p>}

      <section className="kpi-grid">
        <article className="kpi">
          <span>Návštěvy celkem</span>
          <strong>{totals.visits ?? 0}</strong>
        </article>
        <article className="kpi">
          <span>Unikátní lidé</span>
          <strong>{totals.uniqueVisitors ?? 0}</strong>
        </article>
        <article className="kpi">
          <span>Návštěvy dnes</span>
          <strong>{totals.visitsToday ?? 0}</strong>
        </article>
        <article className="kpi">
          <span>Spuštěné kvízy</span>
          <strong>{totals.sessions ?? 0}</strong>
        </article>
        <article className="kpi">
          <span>Dokončené kvízy</span>
          <strong>{totals.finishes ?? 0}</strong>
        </article>
        <article className="kpi">
          <span>Odpovězené otázky</span>
          <strong>{totals.answers ?? 0}</strong>
        </article>
        <article className="kpi">
          <span>Úspěšnost</span>
          <strong>{totals.accuracy ?? 0} %</strong>
        </article>
        <article className="kpi">
          <span>Průměrné hodnocení</span>
          <strong>
            {Number(totals.avgStars ?? 0).toFixed(2)} <small>/ 5</small>
          </strong>
        </article>
      </section>

      <section className="panel">
        <h2>Návštěvníci ({visitors.length})</h2>
        <div className="table-wrap">
          <table>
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
              </tr>
            </thead>
            <tbody>
              {visitors.length === 0 && (
                <tr>
                  <td colSpan={9} className="empty">
                    Zatím žádná data.
                  </td>
                </tr>
              )}
              {visitors.map((visitor) => (
                <tr key={visitor.visitorId}>
                  <td>
                    <strong>{visitor.name || 'Anonym'}</strong>
                    <br />
                    <small className="mono">{visitor.visitorId.slice(0, 8)}</small>
                  </td>
                  <td>{visitor.visits}</td>
                  <td>{visitor.sessions}</td>
                  <td>{visitor.answers}</td>
                  <td>{visitor.accuracy} %</td>
                  <td>
                    {visitor.avgStars ? (
                      <>
                        {Number(visitor.avgStars).toFixed(1)} ★ <small>({visitor.ratings})</small>
                      </>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td>{formatDate(visitor.lastSeen)}</td>
                  <td>{visitor.device || '—'}</td>
                  <td>{visitor.country || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="two-col">
        <section className="panel">
          <h2>Poslední kvízy</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Kdo</th>
                  <th>Režim</th>
                  <th>Body</th>
                  <th>Čas</th>
                  <th>Stav</th>
                  <th>Kdy</th>
                </tr>
              </thead>
              <tbody>
                {sessions.length === 0 && (
                  <tr>
                    <td colSpan={6} className="empty">
                      Zatím žádný kvíz.
                    </td>
                  </tr>
                )}
                {sessions.map((session) => (
                  <tr key={session.id}>
                    <td>{session.name || 'Anonym'}</td>
                    <td>{session.mode === 'easy' ? 'Jednodušší' : session.mode === 'hard' ? 'Těžší' : 'Mix'}</td>
                    <td>
                      {session.correct} / {session.questionCount}
                    </td>
                    <td>{formatDuration(session.durationMs)}</td>
                    <td>
                      <span className={session.finished ? 'tag tag-ok' : 'tag'}>{session.finished ? 'dokončeno' : 'nedokončeno'}</span>
                    </td>
                    <td>{formatDate(session.startedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel">
          <h2>Hodnocení a zpětná vazba</h2>
          <ul className="feedback">
            {ratings.length === 0 && <li className="empty">Zatím žádné hodnocení.</li>}
            {ratings.map((rating) => (
              <li key={rating.id}>
                <div className="feedback-head">
                  <strong>{rating.name || 'Anonym'}</strong>
                  <span className="stars-static">{'★'.repeat(rating.stars)}{'☆'.repeat(5 - rating.stars)}</span>
                </div>
                {rating.comment && <p>{rating.comment}</p>}
                <small className="mono">{formatDate(rating.createdAt)}</small>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
