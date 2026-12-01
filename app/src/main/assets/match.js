"use strict";
// Times are minutes since midnight in the directory's single local timezone.
function findTutors(catalog, query) {
  const {subject, day, start, duration, budget, mode} = query;
  if (!Number.isInteger(start) || start < 0 || !Number.isInteger(duration) || duration <= 0 || start + duration > 1440 || !Number.isFinite(budget) || budget < 0)
    throw new RangeError("Check the start time, budget and session length.");
  const hits = [];
  for (const tutor of catalog) {
    if ((subject && tutor.subject !== subject) || (mode && !tutor.modes.includes(mode)) || tutor.rate > budget)
      continue;
    const eligible = tutor.slots.filter( ([weekday,from,to]) => weekday === day && from <= start && start + duration <= to);
    if (eligible.length)
      hits.push(tutor);
  }
  return hits.sort( (a, b) => a.rate - b.rate || a.name.localeCompare(b.name));
}
if (typeof module !== "undefined")
  module.exports = findTutors;
