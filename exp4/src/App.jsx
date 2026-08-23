import Calendar from './Calendar';
import './App.css';

const sampleEvents = [
  { id: '1', title: 'Instagram launch', date: '2026-08-03', time: '09:00', color: 'violet' },
  { id: '2', title: 'Blog announcement', date: '2026-08-03', time: '14:30', color: 'blue' },
  { id: '3', title: 'Community poll', date: '2026-08-12', time: '11:00', color: 'orange' },
  { id: '4', title: 'Weekly recap', date: '2026-08-21', time: '16:00', color: 'green' },
];

export default function App() {
  return <main className="app-shell"><header className="app-header"><div><p className="eyebrow">Content planning workspace</p><h1>Post schedule</h1><p className="intro">Drag a post to reschedule it, then select it to review or edit its details.</p></div><div className="header-badge">Interactive calendar</div></header><Calendar year={2026} month={7} initialEvents={sampleEvents} /></main>;
}
