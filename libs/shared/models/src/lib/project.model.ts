export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  startDate: string;
  endDate: string;
  members: ProjectMember[];
  tasksTotal: number;
  tasksCompleted: number;
  color: string;
  createdAt: string;
  updatedAt: string;
}

export type ProjectStatus = 'active' | 'completed' | 'on-hold' | 'planning';

export interface ProjectMember {
  id: string;
  name: string;
  avatar?: string;
  color?: string;
  role: string;
}

export interface ProjectTask {
  id: string;
  title: string;
  status: 'todo' | 'in-progress' | 'done';
  assigneeId: string;
  assigneeName: string;
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
}
