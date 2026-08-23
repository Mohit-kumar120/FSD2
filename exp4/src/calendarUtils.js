export function getMonthGrid(year, month) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  return [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, index) => index + 1)];
}

export function mapEventsByDate(events) {
  return events.reduce((grouped, event) => { (grouped[event.date] ??= []).push(event); return grouped; }, {});
}
