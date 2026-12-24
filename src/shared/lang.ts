// Sprache: Englisch ist Standard, Deutsch lässt sich in den Optionen (oder mit ?lang=de) einschalten.
// Wird einmal beim Laden bestimmt; ein Wechsel lädt die Seite neu.
export type Lang = 'en' | 'de';
function detect(): Lang {
  try { const q = new URLSearchParams(globalThis.location?.search ?? '').get('lang'); if (q === 'de' || q === 'en') return q; } catch { /* kein Browser */ }
  try { if (typeof window !== 'undefined' && JSON.parse(localStorage.getItem('plot-armor-gp') ?? '{}')?.set?.lang === 'de') return 'de'; } catch { /* kein Speicher */ }
  return 'en';
}
export const LANG: Lang = detect();
/** Text in der aktiven Sprache */
export const T = <A,>(en: A, de: A): A => (LANG === 'de' ? de : en);
