'use client';

import { useCallback, useEffect, useState } from 'react';
import { formatDate, formatDuration } from './format';
import styles from './admin.module.css';
import VisitorsTable from '@/components/admin/VisitorsTable';
import SessionsTable from '@/components/admin/SessionsTable';
import AdminStats from '@/components/admin/AdminStats';
import RatingsPanel from '@/components/admin/RatingsPanel';

export default function AdminPage() {
  const [authed, setAuthed] = useState(null);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [busyId, setBusyId] = useState(null);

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

  async function removeVisitor(visitor) {
    const label = visitor.name || visitor.visitorId.slice(0, 8);
    const ok = window.confirm(
      `Smazat návštěvníka „${label}“ a všechna jeho data (návštěvy, kvízy, odpovědi, hodnocení)?`,
    );
    if (!ok) return;
    setBusyId(visitor.visitorId);
    setError('');
    try {
      const res = await fetch('/api/admin/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ visitorId: visitor.visitorId }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.ok === false) {
        setError('Návštěvníka se nepodařilo smazat.');
        return;
      }
      await load();
    } catch {
      setError('Návštěvníka se nepodařilo smazat.');
    } finally {
      setBusyId(null);
    }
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
      <header className={styles.topline}>
        <div>
          <span className="pill">Admin panel</span>
          <h1>Přehled návštěvnosti</h1>
          <p className="hint">Aktualizace každých 30 sekund · {formatDate(data?.generatedAt)}</p>
        </div>
        <div className={styles.actions}>
          <button type="button" className="ghost small" onClick={load}>
            Obnovit
          </button>
          <button type="button" className="ghost small" onClick={logout}>
            Odhlásit
          </button>
        </div>
      </header>

      {error && <p className="error">{error}</p>}

      <AdminStats totals={totals} />

      <section className="panel">
        <h2>Návštěvníci ({visitors.length})</h2>
        <VisitorsTable
          visitors={visitors}
          formatDate={formatDate}
          onDelete={removeVisitor}
          busyId={busyId}
        />
      </section>

      <div className="two-col">
        <section className="panel">
          <h2>Poslední kvízy</h2>
          <SessionsTable sessions={sessions} formatDate={formatDate} formatDuration={formatDuration} />
        </section>

        <RatingsPanel ratings={ratings} formatDate={formatDate} />
      </div>
    </main>
  );
}
