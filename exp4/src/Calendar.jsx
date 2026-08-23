import { memo, useCallback, useMemo, useState } from 'react';
import './Calendar.css';
import { getMonthGrid, mapEventsByDate } from './calendarUtils';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const COLORS = ['violet', 'blue', 'orange', 'green'];

const EventChip = memo(function EventChip({ event, onSelect }) {
  const handleDragStart = useCallback((dragEvent) => { dragEvent.dataTransfer.setData('text/plain', event.id); dragEvent.dataTransfer.effectAllowed = 'move'; }, [event.id]);
  return <button type="button" className={`chip chip-${event.color ?? 'blue'}`} draggable onDragStart={handleDragStart} onClick={() => onSelect(event)} aria-label={`View ${event.title}`}><span>{event.time}</span> {event.title}</button>;
});

const DayCell = memo(function DayCell({ day, dateKey, events, onDropEvent, onSelect }) {
  const [isDropTarget, setIsDropTarget] = useState(false);
  const handleDragOver = useCallback((dragEvent) => { dragEvent.preventDefault(); setIsDropTarget(true); }, []);
  const handleDrop = useCallback((dragEvent) => { dragEvent.preventDefault(); setIsDropTarget(false); onDropEvent(dragEvent.dataTransfer.getData('text/plain'), dateKey); }, [dateKey, onDropEvent]);
  if (!day) return <div className="cell cell-empty" aria-hidden="true" />;
  return <div className={`cell ${isDropTarget ? 'cell-drop-target' : ''}`} data-testid={`day-cell-${dateKey}`} onDragOver={handleDragOver} onDragLeave={() => setIsDropTarget(false)} onDrop={handleDrop}><time className="day-num" dateTime={dateKey}>{day}</time><div className="event-list">{events.map((event) => <EventChip key={event.id} event={event} onSelect={onSelect} />)}</div></div>;
});

export default function Calendar({ year, month, initialEvents }) {
  const [events, setEvents] = useState(initialEvents);
  const [visibleDate, setVisibleDate] = useState(() => new Date(year, month, 1));
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [notice, setNotice] = useState('');
  const activeYear = visibleDate.getFullYear();
  const activeMonth = visibleDate.getMonth();
  const grid = useMemo(() => getMonthGrid(activeYear, activeMonth), [activeYear, activeMonth]);
  const eventsByDate = useMemo(() => mapEventsByDate(events), [events]);
  const monthLabel = useMemo(() => new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(visibleDate), [visibleDate]);
  const defaultDate = `${activeYear}-${String(activeMonth + 1).padStart(2, '0')}-01`;
  const changeMonth = useCallback((amount) => { setVisibleDate((current) => new Date(current.getFullYear(), current.getMonth() + amount, 1)); setSelectedEvent(null); setIsCreating(false); setNotice(''); }, []);
  const openEditor = useCallback((event) => { setSelectedEvent(event); setIsCreating(false); setNotice(''); }, []);
  const handleDropEvent = useCallback((eventId, newDate) => { if (!eventId || !newDate) return; const moved = events.find((event) => event.id === eventId); setEvents((current) => current.map((event) => event.id === eventId ? { ...event, date: newDate } : event)); setSelectedEvent((current) => current?.id === eventId ? { ...current, date: newDate } : current); if (moved) setNotice(`${moved.title} moved to ${newDate}.`); }, [events]);
  const handleSave = useCallback((formEvent) => { formEvent.preventDefault(); const values = new FormData(formEvent.currentTarget); const title = values.get('title').trim(); const date = values.get('date'); const time = values.get('time'); if (isCreating) { const created = { id: String(Date.now()), title, date, time, color: COLORS[events.length % COLORS.length] }; setEvents((current) => [...current, created]); setSelectedEvent(created); setIsCreating(false); setNotice(`${created.title} added to the schedule.`); return; } const updated = { ...selectedEvent, title, date, time }; setEvents((current) => current.map((event) => event.id === updated.id ? updated : event)); setSelectedEvent(updated); setNotice('Post details saved.'); }, [events.length, isCreating, selectedEvent]);
  const closeEditor = useCallback(() => { setSelectedEvent(null); setIsCreating(false); }, []);
  const editorEvent = selectedEvent ?? { title: '', date: defaultDate, time: '09:00' };
  const monthEvents = events.filter((event) => event.date.startsWith(`${activeYear}-${String(activeMonth + 1).padStart(2, '0')}`));

  return <section className="calendar-section" aria-label={`${monthLabel} content calendar`}><div className="calendar-toolbar"><div><p className="calendar-kicker">Monthly overview</p><h2>{monthLabel}</h2><p>{monthEvents.length} posts this month</p></div><div className="toolbar-actions"><button className="nav-button" type="button" onClick={() => changeMonth(-1)} aria-label="Previous month">←</button><button className="nav-button" type="button" onClick={() => changeMonth(1)} aria-label="Next month">→</button><button className="add-button" type="button" onClick={() => { setSelectedEvent(null); setIsCreating(true); setNotice(''); }}>+ Add post</button></div></div>{notice && <p className="calendar-notice" role="status">{notice}</p>}<div className="weekday-row" aria-hidden="true">{WEEKDAYS.map((day) => <span key={day}>{day}</span>)}</div><div className="calendar-grid">{grid.map((day, index) => { const dateKey = day ? `${activeYear}-${String(activeMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}` : null; return <DayCell key={dateKey ?? `empty-${index}`} day={day} dateKey={dateKey} events={dateKey ? eventsByDate[dateKey] ?? [] : []} onDropEvent={handleDropEvent} onSelect={openEditor} />; })}</div>{(selectedEvent || isCreating) && <form className="event-editor" onSubmit={handleSave} aria-label={isCreating ? 'Add a post' : 'Edit selected post'}><div className="editor-copy"><p className="editor-title">{isCreating ? 'New scheduled post' : 'Edit post'}</p><p className="editor-date">Set the title, date and time for this content.</p></div><label>Title<input name="title" defaultValue={editorEvent.title} placeholder="e.g. Product launch" required /></label><label>Date<input name="date" type="date" defaultValue={editorEvent.date} required /></label><label>Time<input name="time" type="time" defaultValue={editorEvent.time} required /></label><button type="submit" className="save-button">{isCreating ? 'Add post' : 'Save changes'}</button><button type="button" className="close-button" onClick={closeEditor}>Close</button></form>}</section>;
}
