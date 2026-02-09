import { Integration } from '@enterprise/shared/models';

export const MOCK_INTEGRATIONS: Integration[] = [
  { id: 'i1', name: 'Slack', description: 'Team messaging and notifications', icon: 'slack', category: 'communication', connected: true, connectedAt: '2025-06-15T00:00:00Z', status: 'active' },
  { id: 'i2', name: 'GitHub', description: 'Source code and issue tracking', icon: 'github', category: 'development', connected: true, connectedAt: '2025-03-10T00:00:00Z', status: 'active' },
  { id: 'i3', name: 'Jira', description: 'Project and issue management', icon: 'jira', category: 'productivity', connected: true, connectedAt: '2025-08-22T00:00:00Z', status: 'active' },
  { id: 'i4', name: 'Google Analytics', description: 'Website traffic and user analytics', icon: 'analytics', category: 'analytics', connected: false, status: 'inactive' },
  { id: 'i5', name: 'AWS S3', description: 'Cloud storage for files and assets', icon: 'cloud', category: 'storage', connected: true, connectedAt: '2025-01-05T00:00:00Z', status: 'active' },
  { id: 'i6', name: 'Figma', description: 'Design collaboration and prototyping', icon: 'figma', category: 'productivity', connected: false, status: 'inactive' },
  { id: 'i7', name: 'Datadog', description: 'Application monitoring and logging', icon: 'monitor', category: 'analytics', connected: true, connectedAt: '2025-09-01T00:00:00Z', status: 'error' },
  { id: 'i8', name: 'Notion', description: 'Documentation and knowledge base', icon: 'docs', category: 'productivity', connected: false, status: 'inactive' },
  { id: 'i9', name: 'Stripe', description: 'Payment processing and billing', icon: 'payment', category: 'productivity', connected: true, connectedAt: '2025-04-18T00:00:00Z', status: 'active' },
  { id: 'i10', name: 'SendGrid', description: 'Email delivery and management', icon: 'email', category: 'communication', connected: true, connectedAt: '2025-07-20T00:00:00Z', status: 'active' },
  { id: 'i11', name: 'Vercel', description: 'Frontend deployment and hosting', icon: 'deploy', category: 'development', connected: false, status: 'inactive' },
  { id: 'i12', name: 'Linear', description: 'Issue tracking and project planning', icon: 'linear', category: 'productivity', connected: false, status: 'inactive' },
];
