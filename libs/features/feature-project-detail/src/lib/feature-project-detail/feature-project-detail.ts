import { Component, ChangeDetectionStrategy, signal, computed, OnInit } from '@angular/core';
import { MOCK_PROJECTS, MOCK_PROJECT_TASKS } from '@enterprise/shared/data-access';
import { Project, ProjectTask } from '@enterprise/shared/models';

@Component({
  selector: 'app-feature-project-detail',
  standalone: true,
  imports: [],
  templateUrl: './feature-project-detail.html',
  styleUrl: './feature-project-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureProjectDetail implements OnInit {
  readonly project = signal<Project | null>(null);
  readonly tasks = signal<ProjectTask[]>([]);

  readonly todoTasks = computed(() =>
    this.tasks().filter(t => t.status === 'todo')
  );

  readonly inProgressTasks = computed(() =>
    this.tasks().filter(t => t.status === 'in-progress')
  );

  readonly doneTasks = computed(() =>
    this.tasks().filter(t => t.status === 'done')
  );

  ngOnInit(): void {
    this.project.set(MOCK_PROJECTS[0]);
    this.tasks.set(MOCK_PROJECT_TASKS);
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

  getPriorityColor(priority: string): string {
    const colors: Record<string, string> = {
      'high': '#f1416c',
      'medium': '#f59e0b',
      'low': '#78829d',
    };
    return colors[priority] || '#78829d';
  }
}
