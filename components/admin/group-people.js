function nameKey(name) {
  if (!name) return null;
  const key = String(name)
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  return key || null;
}

// Stejné jméno = stejný člověk i na jiném zařízení.
export function groupVisitors(visitors) {
  const groups = new Map();
  const out = [];

  for (const visitor of visitors) {
    const key = nameKey(visitor.name);
    const ratings = Number(visitor.ratings) || 0;

    if (!key) {
      out.push({
        ...visitor,
        ids: [visitor.visitorId],
        merged: false,
        correct: Number(visitor.correct) || 0,
        answers: Number(visitor.answers) || 0,
        starsSum: (Number(visitor.avgStars) || 0) * ratings,
      });
      continue;
    }

    const existing = groups.get(key);
    if (!existing) {
      const group = {
        ...visitor,
        ids: [visitor.visitorId],
        merged: false,
        sessions: Number(visitor.sessions) || 0,
        visits: Number(visitor.visits) || 0,
        correct: Number(visitor.correct) || 0,
        answers: Number(visitor.answers) || 0,
        ratings,
        starsSum: (Number(visitor.avgStars) || 0) * ratings,
      };
      groups.set(key, group);
      out.push(group);
      continue;
    }

    existing.merged = true;
    existing.ids.push(visitor.visitorId);
    existing.visits += Number(visitor.visits) || 0;
    existing.sessions += Number(visitor.sessions) || 0;
    existing.correct += Number(visitor.correct) || 0;
    existing.answers += Number(visitor.answers) || 0;
    existing.ratings += ratings;
    existing.starsSum += (Number(visitor.avgStars) || 0) * ratings;

    if (new Date(visitor.lastSeen) > new Date(existing.lastSeen)) {
      existing.lastSeen = visitor.lastSeen;
      existing.device = visitor.device;
      existing.country = visitor.country;
    }
  }

  return out
    .map((person) => ({
      ...person,
      accuracy: person.answers ? Math.round((100 * person.correct) / person.answers) : 0,
      avgStars: person.ratings ? person.starsSum / person.ratings : 0,
    }))
    .sort((a, b) => new Date(b.lastSeen) - new Date(a.lastSeen));
}
