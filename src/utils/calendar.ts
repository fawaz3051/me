import { Fixture } from '../data/hilalData';

function escIcs(text: string): string {
  return String(text).replace(/[\\;,]/g, (m) => '\\' + m);
}

function formatIcsDate(d: Date): string {
  return d.toISOString().replace(/[-:]|\.\d{3}/g, '');
}

export function buildIcsContent(fixtures: Fixture[]): string {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Alzaeem//AR',
    'CALSCALE:GREGORIAN',
    'X-WR-CALNAME:مباريات الهلال',
  ];

  for (const fx of fixtures) {
    if (!fx.ts) continue;
    const start = new Date(fx.ts);
    const end = new Date(start.getTime() + 72e5);
    const title = `${fx.a} × ${fx.b}`;

    lines.push(
      'BEGIN:VEVENT',
      `UID:hilal-${formatIcsDate(start)}@alzaeem`,
      `DTSTAMP:${formatIcsDate(new Date())}`,
      `DTSTART:${formatIcsDate(start)}`,
      `DTEND:${formatIcsDate(end)}`,
      `SUMMARY:${escIcs(title)}`,
      `DESCRIPTION:${escIcs(fx.c)}`,
      `LOCATION:${escIcs(fx.v || '')}`,
      'BEGIN:VALARM',
      'TRIGGER:-PT1H',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escIcs(title + ' بعد ساعة')}`,
      'END:VALARM',
      'BEGIN:VALARM',
      'TRIGGER:-PT15M',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escIcs(title + ' بعد 15 دقيقة')}`,
      'END:VALARM',
      'END:VEVENT'
    );
  }

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

export function downloadIcsFile(filename: string, fixtures: Fixture[]): boolean {
  const valid = fixtures.filter((f) => Boolean(f.ts));
  if (!valid.length) return false;

  const content = buildIcsContent(valid);
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return true;
}

export function dayDelta(ts: string): number {
  const matchDate = new Date(ts);
  const now = new Date();
  matchDate.setHours(0, 0, 0, 0);
  now.setHours(0, 0, 0, 0);
  return Math.round((matchDate.getTime() - now.getTime()) / 864e5);
}

export function relativeDayLabel(ts?: string): string {
  if (!ts) return '';
  const k = dayDelta(ts);
  if (k < 0) return 'انتهت';
  if (k === 0) return 'اليوم';
  if (k === 1) return 'غدًا';
  if (k === 2) return 'بعد يومين';
  if (k <= 10) return `بعد ${k} أيام`;
  if (k <= 30) return `بعد ${k} يومًا`;
  return '';
}
