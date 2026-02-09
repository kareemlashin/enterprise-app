import { CalendarEvent } from '@enterprise/shared/models';

export const MOCK_CALENDAR_EVENTS: CalendarEvent[] = [
  { id: 'ce1', title: 'Team Standup', date: '2026-02-09', startTime: '09:00', endTime: '09:15', type: 'meeting', color: '#6366f1', description: 'Daily sync with the dev team' },
  { id: 'ce2', title: 'Sprint Review', date: '2026-02-09', startTime: '14:00', endTime: '15:00', type: 'meeting', color: '#10b981', description: 'Review sprint deliverables' },
  { id: 'ce3', title: 'Website Launch', date: '2026-02-14', startTime: '10:00', endTime: '11:00', type: 'deadline', color: '#ef4444', description: 'Go-live for the new marketing site' },
  { id: 'ce4', title: 'Design Review', date: '2026-02-11', startTime: '11:00', endTime: '12:00', type: 'meeting', color: '#f59e0b', description: 'Review new dashboard mockups' },
  { id: 'ce5', title: 'API Freeze', date: '2026-02-18', startTime: '00:00', endTime: '23:59', type: 'deadline', color: '#ef4444', description: 'No API changes after this date' },
  { id: 'ce6', title: '1:1 with Manager', date: '2026-02-10', startTime: '16:00', endTime: '16:30', type: 'meeting', color: '#8b5cf6' },
  { id: 'ce7', title: 'Security Training', date: '2026-02-12', startTime: '13:00', endTime: '14:30', type: 'event', color: '#06b6d4', description: 'Annual security awareness training' },
  { id: 'ce8', title: 'Board Meeting', date: '2026-02-20', startTime: '09:00', endTime: '11:00', type: 'meeting', color: '#6366f1', description: 'Q1 progress report' },
  { id: 'ce9', title: 'Release v2.5', date: '2026-02-25', startTime: '08:00', endTime: '10:00', type: 'deadline', color: '#10b981', description: 'Production release' },
  { id: 'ce10', title: 'Team Lunch', date: '2026-02-13', startTime: '12:00', endTime: '13:30', type: 'event', color: '#f59e0b', description: 'Monthly team lunch' },
  { id: 'ce11', title: 'Retrospective', date: '2026-02-16', startTime: '15:00', endTime: '16:00', type: 'meeting', color: '#10b981' },
  { id: 'ce12', title: 'Investor Call', date: '2026-02-21', startTime: '10:00', endTime: '11:00', type: 'meeting', color: '#8b5cf6' },
];
