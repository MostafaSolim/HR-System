'use client';

import { useEffect, useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { useAuth } from '@/shared/hooks'; // Add this import
import { getAllHolidays, getEmployeeSchedule } from '../api/index';
import type { ComponentProps } from 'react';

type CalendarEvents = ComponentProps<typeof FullCalendar>['events'];
import s from '../page.module.css';

const getHolidayColor = (type: string) => {
  switch (type) {
    case 'NATIONAL':
      return '#584d4dff';
    case 'ORGANIZATIONAL':
      return '#00ff2fff';
    case 'WEEKLY_REST':
      return '#ff0000ff';
    default:
      return '#383875ff';
  }
};

export default function EmployeeViewCalendar({ defaultView = 'holidays' }: { defaultView?: 'holidays' | 'shifts' }) {
  const { user } = useAuth(); // Get the logged-in user
  const [events, setEvents] = useState<CalendarEvents>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [range, setRange] = useState<{ from: string; to: string }>();
  const [calendarView, setCalendarView] = useState<'holidays' | 'shifts'>(defaultView);

  useEffect(() => {
    let current = true;
    const fetchData = async () => {
      try {
        setLoading(true);
        setError('');
        setEvents([]);

        if (calendarView === 'holidays') {
          // Fetch holidays
          const holidays = await getAllHolidays();
          const holidayEvents = holidays
            .filter(h => h.active)
            .map(h => ({
              id: `holiday-${h.id}`,
              title: h.name,
              start: h.startDate,
              end: h.endDate ?? h.startDate,
              allDay: true,
              color: getHolidayColor(h.type),
              extendedProps: { type: 'holiday' }
            }));
          if (current) setEvents(holidayEvents);
        } else {
          const schedule = user?.userid && range ? await getEmployeeSchedule(range.from, range.to) : [];
          if (current) setEvents(schedule);
        }
      } catch {
        if (current) setError('Could not load calendar data.');
      } finally {
        if (current) setLoading(false);
      }
    };

    fetchData();
    return () => { current = false; };
  }, [user?.userid, calendarView, range]);

  return (
    <div className={s.container}>
      {/* View Toggle Buttons */}
      <div style={{
        marginBottom: '1rem',
        display: 'flex',
        gap: '1rem',
        justifyContent: 'center'
      }}>
        <button
          onClick={() => setCalendarView('shifts')}
          style={{
            padding: '0.75rem 1.5rem',
            borderRadius: '0.5rem',
            border: 'none',
            backgroundColor: calendarView === 'shifts' ? '#3b82f6' : '#e5e7eb',
            color: calendarView === 'shifts' ? 'white' : '#4b5563',
            cursor: 'pointer',
            fontWeight: '600',
            transition: 'all 0.2s ease',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}
        >
          My Shifts
        </button>
        <button
          onClick={() => setCalendarView('holidays')}
          style={{
            padding: '0.5rem 1rem',
            borderRadius: '0.375rem',
            border: 'none',
            backgroundColor: calendarView === 'holidays' ? '#10b981' : '#6b7280',
            color: 'white',
            cursor: 'pointer',
            fontWeight: calendarView === 'holidays' ? 'bold' : 'normal'
          }}
        >
          Holidays
        </button>
      </div>

      {/* Legend */}
      <div style={{
        marginBottom: '1rem',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1rem',
        justifyContent: 'center',
        fontSize: '0.875rem'
      }}>
        {calendarView === 'holidays' && (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: '#584d4dff', borderRadius: '2px' }}></div>
              <span>National Holiday</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: '#00ff2fff', borderRadius: '2px' }}></div>
              <span>Organizational Holiday</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: '#ff0000ff', borderRadius: '2px' }}></div>
              <span>Weekly Rest</span>
            </div>
          </>
        )}
      </div>

      {loading && <p role="status">Loading calendar data…</p>}
      {error && <p role="alert">{error}</p>}
      <FullCalendar
        datesSet={({ startStr, endStr }) => {
          const from = startStr.slice(0, 10);
          const to = endStr.slice(0, 10);
          setRange(previous => previous?.from === from && previous.to === to ? previous : { from, to });
        }}

        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        events={events}
        height="auto"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,timeGridWeek,timeGridDay'
        }}
        eventClick={(info) => {
          const event = info.event;
          const extendedProps = event.extendedProps;

          if (extendedProps.type === 'shift') {
            alert(
              `Shift: ${extendedProps.shiftName}\n` +
              `Status: ${extendedProps.status}\n` +
              `Time: ${extendedProps.startTime} - ${extendedProps.endTime}\n` +
              `Date: ${event.start?.toLocaleDateString()}`
            );
          } else {
            alert(
              `Holiday: ${event.title}\n` +
              `Date: ${event.start?.toLocaleDateString()}`
            );
          }
        }}
        eventContent={(eventInfo) => {
          const timeText = eventInfo.event.allDay
            ? ''
            : eventInfo.timeText;

          return (
            <div style={{ padding: '2px' }}>
              <div style={{ fontWeight: 'bold', fontSize: '0.85em' }}>
                {eventInfo.event.title}
              </div>
              {timeText && (
                <div style={{ fontSize: '0.75em', opacity: 0.8 }}>
                  {timeText}
                </div>
              )}
            </div>
          );
        }}
      />
    </div>
  );
}
