'use client';

export default function RatingsPanel({ ratings, formatDate }) {
  return (
    <section className="panel">
      <h2>Hodnocení a zpětná vazba</h2>
      <ul className="feedback">
        {ratings.length === 0 && <li className="empty">Zatím žádné hodnocení.</li>}
        {ratings.map((rating) => (
          <li key={rating.id}>
            <div className="feedback-head">
              <strong>{rating.name || 'Anonym'}</strong>
              <span className="stars-static">
                {'★'.repeat(rating.stars)}
                {'☆'.repeat(5 - rating.stars)}
              </span>
            </div>
            {rating.comment && <p>{rating.comment}</p>}
            <small className="mono">{formatDate(rating.createdAt)}</small>
          </li>
        ))}
      </ul>
    </section>
  );
}
