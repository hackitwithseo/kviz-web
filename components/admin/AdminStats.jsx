'use client';

export default function AdminStats({ totals }) {
  return (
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
        <span>Odpovězené otázky</span>
        <strong>{totals.answers ?? 0}</strong>
      </article>
      <article className="kpi">
        <span>Spuštěné kvízy</span>
        <strong>{totals.sessions ?? 0}</strong>
      </article>
      <article className="kpi">
        <span>Dokončené kvízy</span>
        <strong>{totals.finishes ?? 0}</strong>
      </article>
      <article className="kpi is-key">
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
  );
}
