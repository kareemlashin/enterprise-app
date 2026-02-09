import { ActivityEvent } from '@enterprise/shared/models';

export const MOCK_ACTIVITY_EVENTS: ActivityEvent[] = [
  { id: 'ae1', type: 'user', message: 'John Admin updated the project settings', userId: '1', userName: 'John Admin', userColor: '#6366f1', target: 'Website Redesign', createdAt: '2026-02-09T08:30:00Z' },
  { id: 'ae2', type: 'deployment', message: 'Production deployment completed successfully', userId: '5', userName: 'Charlie Brown', userColor: '#8b5cf6', target: 'v2.4.1', createdAt: '2026-02-09T07:15:00Z' },
  { id: 'ae3', type: 'project', message: 'Jane Smith completed task: Design homepage wireframes', userId: '2', userName: 'Jane Smith', userColor: '#10b981', target: 'Website Redesign', createdAt: '2026-02-08T17:00:00Z' },
  { id: 'ae4', type: 'security', message: 'Failed login attempt detected from unknown IP', userId: '0', userName: 'System', userColor: '#ef4444', target: '203.0.113.42', createdAt: '2026-02-08T15:30:00Z' },
  { id: 'ae5', type: 'user', message: 'Alice Williams was deactivated', userId: '1', userName: 'John Admin', userColor: '#6366f1', target: 'Alice Williams', createdAt: '2026-02-08T14:00:00Z' },
  { id: 'ae6', type: 'integration', message: 'Datadog integration encountered an error', userId: '0', userName: 'System', userColor: '#f59e0b', target: 'Datadog', createdAt: '2026-02-08T12:45:00Z' },
  { id: 'ae7', type: 'project', message: 'Bob Johnson started task: Set up CMS integration', userId: '3', userName: 'Bob Johnson', userColor: '#f59e0b', target: 'Website Redesign', createdAt: '2026-02-08T10:00:00Z' },
  { id: 'ae8', type: 'system', message: 'System backup completed (42.3 GB)', userId: '0', userName: 'System', userColor: '#99a1b7', createdAt: '2026-02-08T03:00:00Z' },
  { id: 'ae9', type: 'user', message: 'Charlie Brown updated security settings', userId: '5', userName: 'Charlie Brown', userColor: '#8b5cf6', createdAt: '2026-02-07T16:20:00Z' },
  { id: 'ae10', type: 'deployment', message: 'Staging deployment started', userId: '3', userName: 'Bob Johnson', userColor: '#f59e0b', target: 'v2.4.1-rc1', createdAt: '2026-02-07T14:00:00Z' },
  { id: 'ae11', type: 'project', message: 'New project created: API Gateway Migration', userId: '1', userName: 'John Admin', userColor: '#6366f1', createdAt: '2026-02-07T09:30:00Z' },
  { id: 'ae12', type: 'security', message: 'Two-factor authentication enabled', userId: '2', userName: 'Jane Smith', userColor: '#10b981', createdAt: '2026-02-06T11:00:00Z' },
  { id: 'ae13', type: 'integration', message: 'Slack integration configured for #general channel', userId: '1', userName: 'John Admin', userColor: '#6366f1', target: 'Slack', createdAt: '2026-02-06T08:00:00Z' },
  { id: 'ae14', type: 'system', message: 'Database migration completed (v45 → v46)', userId: '0', userName: 'System', userColor: '#99a1b7', createdAt: '2026-02-05T22:00:00Z' },
  { id: 'ae15', type: 'user', message: 'New user registered: Sarah Connor', userId: '0', userName: 'System', userColor: '#99a1b7', target: 'Sarah Connor', createdAt: '2026-02-05T15:00:00Z' },
];
