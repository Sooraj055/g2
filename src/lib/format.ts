// All date/time display derived from ISO strings in the data file.
const fmt = (iso: string, tz: string, o: Intl.DateTimeFormatOptions, lang = 'en') => new Intl.DateTimeFormat(lang, { timeZone: tz, ...o }).format(new Date(iso))
const part = (iso: string, tz: string, type: string, o: Intl.DateTimeFormatOptions, lang = 'en') =>
  new Intl.DateTimeFormat(lang, { timeZone: tz, ...o }).formatToParts(new Date(iso)).find(p => p.type === type)?.value ?? ''

export const dateDotted = (iso: string, tz: string) => `${part(iso, tz, 'day', { day: '2-digit' })}.${part(iso, tz, 'month', { month: '2-digit' })}.${part(iso, tz, 'year', { year: 'numeric' })}`
export const dateLong = (iso: string, tz: string, lang = 'en') => fmt(iso, tz, { day: 'numeric', month: 'long', year: 'numeric' }, lang)
export const timeShort = (iso: string, tz: string, lang = 'en') => fmt(iso, tz, { hour: 'numeric', minute: '2-digit' }, lang)
const ordinal = (n: number) => { const s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]) }
/** "Sunday, 23rd of May, 2027" */
export const dateWithOrdinal = (iso: string, tz: string, lang = 'en') => {
  const wd = fmt(iso, tz, { weekday: 'long' }, lang), d = +part(iso, tz, 'day', { day: 'numeric' }), m = fmt(iso, tz, { month: 'long' }, lang), y = part(iso, tz, 'year', { year: 'numeric' })
  return lang === 'en' ? `${wd}, ${ordinal(d)} of ${m}, ${y}` : fmt(iso, tz, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }, lang)
}
const ics = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
export const calendarHref = (title: string, loc: string, start: string, end: string) =>
  'data:text/calendar;charset=utf8,' + encodeURIComponent(['BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT', `DTSTART:${ics(start)}`, `DTEND:${ics(end)}`, `SUMMARY:${title}`, `LOCATION:${loc}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n'))
