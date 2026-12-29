import { fuzzyScore } from '@ui-sdk/core/text-match';

export const emptyFilters = { type: '', category: '', location: '', date: null };
const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});
export const niceDate = (date) => dateFormat.format(new Date(date));

export function reportsFor(items, userId, history = false) {
  return items.filter((r) => r.userId === userId && (r.status === 'closed') === history);
}

function matchesSearch(report, words) {
  if (!words.length) return true;
  const values = [
    report.title,
    report.category,
    report.type,
    report.status,
    report.location,
    report.description,
    report.id,
    niceDate(report.date),
  ];
  return words.every((word) => values.some((value) => fuzzyScore(String(value ?? ''), word) > 0));
}

export function filterReports(items, query, filters) {
  const words = query.trim().split(/\s+/).filter(Boolean);
  // ISO YYYY-MM-DD dates preserve chronological order in string comparisons.
  return items.filter(
    (r) =>
      (!filters.type || r.type === filters.type) &&
      (!filters.category || r.category === filters.category) &&
      (!filters.location || r.location === filters.location) &&
      (!filters.date || (r.date >= filters.date[0] && r.date <= filters.date[1])) &&
      matchesSearch(r, words),
  );
}
