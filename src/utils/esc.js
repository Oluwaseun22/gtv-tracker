// ─────────────────────────────────────────────
// HTML ESCAPE UTILITY
// Prevents XSS when inserting user data into
// innerHTML. In React we mostly use JSX which
// auto-escapes, but this stays here for any
// raw string operations.
// ─────────────────────────────────────────────

export function esc(str) {
  if (!str) return ''
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}
