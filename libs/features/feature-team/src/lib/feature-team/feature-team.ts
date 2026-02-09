import { Component, ChangeDetectionStrategy, signal, computed, OnInit } from '@angular/core';
import { MOCK_TEAM_MEMBERS } from '@enterprise/shared/data-access';

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: 'online' | 'offline' | 'away';
  color: string;
  location: string;
}

@Component({
  selector: 'app-feature-team',
  standalone: true,
  imports: [],
  templateUrl: './feature-team.html',
  styleUrl: './feature-team.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureTeam implements OnInit {
  readonly members = signal<TeamMember[]>([]);
  readonly searchQuery = signal('');

  readonly filteredMembers = computed(() => {
    const query = this.searchQuery().toLowerCase();
    if (!query) return this.members();

    return this.members().filter(m =>
      m.name.toLowerCase().includes(query) ||
      m.email.toLowerCase().includes(query) ||
      m.role.toLowerCase().includes(query)
    );
  });

  ngOnInit(): void {
    this.members.set(MOCK_TEAM_MEMBERS);
  }

  updateSearch(value: string): void {
    this.searchQuery.set(value);
  }

  getStatusColor(status: string): string {
    const colors: Record<string, string> = {
      'online': '#17c653',
      'away': '#f59e0b',
      'offline': '#99a1b7',
    };
    return colors[status] || '#99a1b7';
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map(n => n.charAt(0))
      .join('')
      .toUpperCase();
  }
}
