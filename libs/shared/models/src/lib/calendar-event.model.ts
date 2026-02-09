export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  type: CalendarEventType;
  color: string;
  description?: string;
}

export type CalendarEventType = 'meeting' | 'deadline' | 'reminder' | 'event';
