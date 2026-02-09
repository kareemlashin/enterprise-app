import { Component, ChangeDetectionStrategy, signal, OnInit } from '@angular/core';
import {
  MOCK_TEAMS,
  MOCK_SALES_HIGHLIGHTS,
  MOCK_BLOCKED_USERS,
} from '@enterprise/shared/data-access';
import { Team, SalesHighlight, BlockedUser } from '@enterprise/shared/models';
import { SkeletonComponent } from '@enterprise/design-system';

@Component({
  selector: 'app-feature-dashboard',
  standalone: true,
  imports: [SkeletonComponent],
  templateUrl: './feature-dashboard.html',
  styleUrl: './feature-dashboard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureDashboard implements OnInit {
  readonly teams = signal<Team[]>([]);
  readonly highlights = signal<SalesHighlight[]>([]);
  readonly blockedUsers = signal<BlockedUser[]>([]);
  readonly isLoading = signal(true);
  readonly searchQuery = signal('');

  readonly totalSales = 295700;
  readonly salesGrowth = 2.7;

  ngOnInit(): void {
    setTimeout(() => {
      this.teams.set(MOCK_TEAMS);
      this.highlights.set(MOCK_SALES_HIGHLIGHTS);
      this.blockedUsers.set(MOCK_BLOCKED_USERS);
      this.isLoading.set(false);
    }, 600);
  }

  formatCurrency(value: number): string {
    if (value >= 1000) {
      return '$' + Math.round(value / 1000) + 'k';
    }
    return '$' + value.toLocaleString();
  }

  getStarArray(rating: number): boolean[] {
    return Array.from({ length: 5 }, (_, i) => i < rating);
  }

  getMemberOverflow(team: Team): number {
    return Math.max(0, team.members.length - 3);
  }

  getVisibleMembers(team: Team): typeof team.members {
    return team.members.slice(0, 3);
  }
}
