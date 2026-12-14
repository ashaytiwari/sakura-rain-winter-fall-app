/**
 * Formats an ISO `YYYY-MM-DD` date string into a readable locale date.
 * @param {string} dateString
 * @returns {string}
 */
export function formatReadableDate(dateString) {
  if (!dateString) return 'Flexible'
  const parsed = new Date(`${dateString}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return dateString
  return parsed.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}
