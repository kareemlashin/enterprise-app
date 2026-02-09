import { Component, ChangeDetectionStrategy, signal, computed, OnInit } from '@angular/core';
import { MOCK_CALENDAR_EVENTS } from '@enterprise/shared/data-access';
import { CalendarEvent } from '@enterprise/shared/models';

interface DayCell {
  date: number;
  isCurrentMonth: boolean;
  events: CalendarEvent[];
}

@Component({
  selector: 'app-feature-calendar',
  standalone: true,
  imports: [],
  templateUrl: './feature-calendar.html',
  styleUrl: './feature-calendar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureCalendar implements OnInit {
  readonly currentMonth = signal(new Date(2026, 1)); // February 2026
  readonly events = signal<CalendarEvent[]>([]);

  readonly monthName = computed(() => {
    const date = this.currentMonth();
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  });

  readonly daysInMonth = computed(() => {
    const date = this.currentMonth();
    const year = date.getFullYear();
    const month = date.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: DayCell[] = [];

    // Add previous month days
    const prevMonthDays = startingDayOfWeek;
    const prevMonth = new Date(year, month, 0);
    const prevMonthLastDay = prevMonth.getDate();
    for (let i = prevMonthDays - 1; i >= 0; i--) {
      days.push({
        date: prevMonthLastDay - i,
        isCurrentMonth: false,
        events: []
      });
    }

    // Add current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
      const dayEvents = this.events().filter(e => e.date === dateStr);
      days.push({
        date: i,
        isCurrentMonth: true,
        events: dayEvents
      });
    }

    // Add next month days to complete grid
    const remainingCells = 42 - days.length;
    for (let i = 1; i <= remainingCells; i++) {
      days.push({
        date: i,
        isCurrentMonth: false,
        events: []
      });
    }

    return days;
  });

  readonly upcomingEvents = computed(() => {
    const today = new Date();
    return this.events()
      .filter(e => new Date(e.date) >= today)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(0, 5);
  });

  ngOnInit(): void {
    this.events.set(MOCK_CALENDAR_EVENTS);
  }

  previousMonth(): void {
    const current = this.currentMonth();
    this.currentMonth.set(new Date(current.getFullYear(), current.getMonth() - 1));
  }

  nextMonth(): void {
    const current = this.currentMonth();
    this.currentMonth.set(new Date(current.getFullYear(), current.getMonth() + 1));
  }

  goToToday(): void {
    this.currentMonth.set(new Date(2026, 1)); // February 2026
  }
}
