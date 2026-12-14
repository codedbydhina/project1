function toIcsUtc(isoString) {
  const date = new Date(isoString);
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcsText(value) {
  return String(value || '')
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
}

export function downloadCeremonyIcs(ceremony, coupleTitle) {
  const dtStamp = toIcsUtc(new Date().toISOString());
  const dtStart = toIcsUtc(ceremony.startIso);
  const dtEnd = toIcsUtc(ceremony.endIso);
  const location = `${ceremony.venueName}, ${ceremony.address} (${ceremony.landmark})`;
  const description = [
    `${ceremony.name} — ${ceremony.purpose}`,
    ceremony.hosts,
    `Dress Code: ${ceremony.dressCode}`,
    `Note: ${ceremony.specialNote}`,
  ].join('\n');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Shoban and Rufina Wedding//Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${ceremony.id}-${dtStart}@wedding-invite`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeIcsText(`${coupleTitle}: ${ceremony.name}`)}`,
    `LOCATION:${escapeIcsText(location)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${ceremony.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
