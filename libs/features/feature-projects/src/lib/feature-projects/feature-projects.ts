import { Component, ChangeDetectionStrategy, signal, OnInit } from '@angular/core';
import { MOCK_PROJECTS } from '@enterprise/shared/data-access';
import { Project } from '@enterprise/shared/models';

@Component({
  selector: 'app-feature-projects',
  standalone: true,
  imports: [],
  templateUrl: './feature-projects.html',
  styleUrl: './feature-projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureProjects implements OnInit {
  readonly projects = signal<Project[]>([]);

  ngOnInit(): void {
    this.projects.set(MOCK_PROJECTS);
  }

  getStatusColor(status: string): string {
    const colors: Record<string, string> = {
      'active': '#17c653',
      'completed': '#6366f1',
      'on-hold': '#f59e0b',
      'planning': '#78829d',
    };
    return colors[status] || '#78829d';
  }

  getVisibleMembers(project: Project) {
    return project.members.slice(0, 3);
  }

  getMemberOverflow(project: Project): number {
    return Math.max(0, project.members.length - 3);
  }
}
