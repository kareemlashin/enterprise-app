import { Component, ChangeDetectionStrategy, signal, computed, OnInit } from '@angular/core';
import { MOCK_INTEGRATIONS } from '@enterprise/shared/data-access';
import { Integration } from '@enterprise/shared/models';

type FilterType = 'all' | 'connected' | 'available';

@Component({
  selector: 'app-feature-integrations',
  standalone: true,
  imports: [],
  templateUrl: './feature-integrations.html',
  styleUrl: './feature-integrations.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureIntegrations implements OnInit {
  readonly integrations = signal<Integration[]>([]);
  readonly filter = signal<FilterType>('all');

  readonly filteredIntegrations = computed(() => {
    const filterValue = this.filter();
    const items = this.integrations();

    if (filterValue === 'all') return items;
    if (filterValue === 'connected') return items.filter(i => i.connected);
    if (filterValue === 'available') return items.filter(i => !i.connected);

    return items;
  });

  ngOnInit(): void {
    this.integrations.set(MOCK_INTEGRATIONS);
  }

  setFilter(filter: FilterType): void {
    this.filter.set(filter);
  }

  getStatusColor(status: string): string {
    const colors: Record<string, string> = {
      'active': '#17c653',
      'error': '#f1416c',
      'inactive': '#99a1b7',
    };
    return colors[status] || '#99a1b7';
  }

  getCategoryColor(category: string): string {
    const colors: Record<string, string> = {
      'communication': '#6366f1',
      'development': '#10b981',
      'productivity': '#f59e0b',
      'analytics': '#8b5cf6',
      'storage': '#06b6d4',
    };
    return colors[category] || '#78829d';
  }
}
