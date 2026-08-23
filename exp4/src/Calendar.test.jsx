import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import Calendar from './Calendar';
import { getMonthGrid, mapEventsByDate } from './calendarUtils';

const events = [
  { id: 'a', title: 'Launch post', date: '2026-08-03', time: '09:00', color: 'blue' },
  { id: 'b', title: 'Story', date: '2026-08-12', time: '12:00', color: 'violet' },
];

describe('calendar data and interactions', () => {
  afterEach(cleanup);

  it('creates a grid and maps events to their dates', () => {
    expect(getMonthGrid(2026, 7)).toHaveLength(37);
    expect(mapEventsByDate(events)['2026-08-03']).toHaveLength(1);
  });

  it('moves a post to a new day with drag and drop', () => {
    render(<Calendar year={2026} month={7} initialEvents={events} />);
    const transfer = { getData: () => 'a', setData: () => {}, effectAllowed: '' };
    fireEvent.dragStart(screen.getByRole('button', { name: 'View Launch post' }), { dataTransfer: transfer });
    fireEvent.drop(screen.getByTestId('day-cell-2026-08-05'), { dataTransfer: transfer });
    expect(screen.getByTestId('day-cell-2026-08-05')).toHaveTextContent('Launch post');
  });

  it('edits a selected post', async () => {
    const user = userEvent.setup();
    render(<Calendar year={2026} month={7} initialEvents={events} />);
    await user.click(screen.getByRole('button', { name: 'View Launch post' }));
    await user.clear(screen.getByLabelText('Title'));
    await user.type(screen.getByLabelText('Title'), 'Updated launch');
    await user.click(screen.getByRole('button', { name: 'Save changes' }));
    expect(screen.getByRole('button', { name: 'View Updated launch' })).toBeInTheDocument();
  });
});
