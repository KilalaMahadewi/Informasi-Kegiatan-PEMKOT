export const downloadICS = (event) => {
    const { title, date, time, location, description } = event;

    // Parse date and time to proper format YYYYMMDDTHHMMSS
    // date: "2026-02-04", time: "08:00 - 10:00" or just "08:00"

    const dateStr = date.replace(/-/g, ''); // 20260204

    let startStr = '080000';
    let endStr = '090000';

    try {
        if (time.includes(' - ')) {
            const [startTime, endTime] = time.split(' - ');
            startStr = startTime.replace(':', '') + '00';
            endStr = endTime.replace(':', '') + '00';
        } else {
            // Single time provided
            startStr = time.replace(':', '') + '00';
            // Add 1 hour for end time
            const [hours, mins] = time.split(':').map(Number);
            const endH = (hours + 1) % 24;
            endStr = String(endH).padStart(2, '0') + String(mins).padStart(2, '0') + '00';
        }
    } catch (e) {
        console.error("Time parsing error", e);
    }

    const dtStart = `${dateStr}T${startStr}`;
    const dtEnd = `${dateStr}T${endStr}`;

    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//InfoKegiatan Semarang//NONSGML//EN
BEGIN:VEVENT
UID:${Date.now()}@infokegiatan.semamrang.go.id
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTSTART:${dtStart}
DTEND:${dtEnd}
SUMMARY:${title}
DESCRIPTION:${description}
LOCATION:${location}
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${title.replace(/\s+/g, '_')}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};
