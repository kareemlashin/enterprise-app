import { Component, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { MOCK_ACTIVITY_EVENTS } from '@enterprise/shared/data-access';

type FilterType = 'all' | 'user' | 'project' | 'system' | 'security' | 'deployment' | 'integration';

@Component({
  selector: 'app-feature-activity',
  standalone: true,
  imports: [],
  templateUrl: './feature-activity.html',
  styleUrl: './feature-activity.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureActivity {
  readonly events = signal(MOCK_ACTIVITY_EVENTS);
  readonly activeFilter = signal<FilterType>('all');

  readonly filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'User', value: 'user' },
    { label: 'Project', value: 'project' },
    { label: 'System', value: 'system' },
    { label: 'Security', value: 'security' },
    { label: 'Deployment', value: 'deployment' },
    { label: 'Integration', value: 'integration' },
  ];

  readonly filteredEvents = computed(() => {
    const filter = this.activeFilter();
    const all = this.events();
    if (filter === 'all') return all;
    return all.filter(e => e.type === filter);
  });

  setFilter(filter: FilterType): void {
    this.activeFilter.set(filter);
  }

  getTimeAgo(dateStr: string): string {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  }

  getTypeColor(type: string): string {
    const colors: Record<string, string> = {
      user: '#6366f1', project: '#10b981', system: '#78829d',
      security: '#f1416c', deployment: '#06b6d4', integration: '#f59e0b',
    };
    return colors[type] || '#78829d';
  }

  getTypeIcon(type: string): string {
    const icons: Record<string, string> = {
      user: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zm-4 7a7 7 0 0 0-7 7h14a7 7 0 0 0-7-7z',
      project: 'M2 6a2 2 0 0 1 2-2h5l2 2h5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6z',
      system: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
      security: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
      deployment: 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12',
      integration: 'M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1',
    };
    return icons[type] || icons['system'];
  }
}
