/** Format ISO date (YYYY-MM-DD) → "22/11/2025" */
export function formatDate(iso: string): string {
  if (!iso) return ''
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}

/** Format a number with French locale (e.g. 12 300) */
export function formatNum(n: number): string {
  return n.toLocaleString('fr-FR')
}

/** Today as YYYY-MM-DD */
export function today(): string {
  return new Date().toISOString().slice(0, 10)
}
