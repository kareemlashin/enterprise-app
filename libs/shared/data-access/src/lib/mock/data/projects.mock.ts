import { Project, ProjectTask } from '@enterprise/shared/models';

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1', name: 'Website Redesign', description: 'Complete overhaul of the marketing website with modern UI', status: 'active', progress: 68,
    startDate: '2026-01-15', endDate: '2026-03-30', tasksTotal: 24, tasksCompleted: 16, color: '#6366f1',
    members: [
      { id: '1', name: 'John Admin', color: '#6366f1', role: 'Lead' },
      { id: '2', name: 'Jane Smith', color: '#10b981', role: 'Designer' },
      { id: '3', name: 'Bob Johnson', color: '#f59e0b', role: 'Developer' },
    ],
    createdAt: '2026-01-10T00:00:00Z', updatedAt: '2026-02-08T00:00:00Z',
  },
  {
    id: 'p2', name: 'Mobile App v2', description: 'React Native mobile app with offline support', status: 'active', progress: 42,
    startDate: '2026-01-01', endDate: '2026-04-15', tasksTotal: 36, tasksCompleted: 15, color: '#10b981',
    members: [
      { id: '3', name: 'Bob Johnson', color: '#f59e0b', role: 'Lead' },
      { id: '4', name: 'Alice Williams', color: '#ef4444', role: 'Developer' },
    ],
    createdAt: '2025-12-20T00:00:00Z', updatedAt: '2026-02-07T00:00:00Z',
  },
  {
    id: 'p3', name: 'API Gateway Migration', description: 'Migrate REST APIs to GraphQL gateway', status: 'planning', progress: 10,
    startDate: '2026-03-01', endDate: '2026-06-30', tasksTotal: 18, tasksCompleted: 2, color: '#f59e0b',
    members: [
      { id: '1', name: 'John Admin', color: '#6366f1', role: 'Architect' },
      { id: '5', name: 'Charlie Brown', color: '#8b5cf6', role: 'Developer' },
    ],
    createdAt: '2026-02-01T00:00:00Z', updatedAt: '2026-02-08T00:00:00Z',
  },
  {
    id: 'p4', name: 'Analytics Dashboard', description: 'Real-time analytics with custom reports', status: 'completed', progress: 100,
    startDate: '2025-10-01', endDate: '2026-01-15', tasksTotal: 20, tasksCompleted: 20, color: '#ef4444',
    members: [
      { id: '2', name: 'Jane Smith', color: '#10b981', role: 'Lead' },
      { id: '3', name: 'Bob Johnson', color: '#f59e0b', role: 'Developer' },
    ],
    createdAt: '2025-09-15T00:00:00Z', updatedAt: '2026-01-15T00:00:00Z',
  },
  {
    id: 'p5', name: 'Security Audit', description: 'Comprehensive security review and penetration testing', status: 'on-hold', progress: 35,
    startDate: '2026-01-20', endDate: '2026-02-28', tasksTotal: 12, tasksCompleted: 4, color: '#8b5cf6',
    members: [
      { id: '1', name: 'John Admin', color: '#6366f1', role: 'Lead' },
    ],
    createdAt: '2026-01-15T00:00:00Z', updatedAt: '2026-02-05T00:00:00Z',
  },
  {
    id: 'p6', name: 'CI/CD Pipeline', description: 'Automated testing and deployment pipeline', status: 'active', progress: 85,
    startDate: '2025-12-01', endDate: '2026-02-28', tasksTotal: 14, tasksCompleted: 12, color: '#06b6d4',
    members: [
      { id: '5', name: 'Charlie Brown', color: '#8b5cf6', role: 'DevOps' },
      { id: '3', name: 'Bob Johnson', color: '#f59e0b', role: 'Developer' },
    ],
    createdAt: '2025-11-20T00:00:00Z', updatedAt: '2026-02-08T00:00:00Z',
  },
];

export const MOCK_PROJECT_TASKS: ProjectTask[] = [
  { id: 't1', title: 'Design homepage wireframes', status: 'done', assigneeId: '2', assigneeName: 'Jane Smith', priority: 'high', dueDate: '2026-02-01' },
  { id: 't2', title: 'Implement responsive navigation', status: 'done', assigneeId: '3', assigneeName: 'Bob Johnson', priority: 'high', dueDate: '2026-02-05' },
  { id: 't3', title: 'Set up CMS integration', status: 'in-progress', assigneeId: '3', assigneeName: 'Bob Johnson', priority: 'medium', dueDate: '2026-02-15' },
  { id: 't4', title: 'Create contact form', status: 'in-progress', assigneeId: '1', assigneeName: 'John Admin', priority: 'medium', dueDate: '2026-02-18' },
  { id: 't5', title: 'Performance optimization', status: 'todo', assigneeId: '3', assigneeName: 'Bob Johnson', priority: 'low', dueDate: '2026-03-01' },
  { id: 't6', title: 'SEO audit and fixes', status: 'todo', assigneeId: '2', assigneeName: 'Jane Smith', priority: 'medium', dueDate: '2026-03-10' },
  { id: 't7', title: 'Browser testing', status: 'todo', assigneeId: '4', assigneeName: 'Alice Williams', priority: 'high', dueDate: '2026-03-15' },
  { id: 't8', title: 'Deploy to staging', status: 'todo', assigneeId: '1', assigneeName: 'John Admin', priority: 'high', dueDate: '2026-03-20' },
];
