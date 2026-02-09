import { Role, Permission } from '@enterprise/shared/models';

export const MOCK_PERMISSIONS: Permission[] = [
  { id: 'p1', key: 'admin.access', name: 'Admin Access', description: 'Access the admin panel', module: 'admin' },
  { id: 'p2', key: 'admin.users.view', name: 'View Users', description: 'View user list', module: 'admin' },
  { id: 'p3', key: 'admin.users.edit', name: 'Edit Users', description: 'Create and edit users', module: 'admin' },
  { id: 'p4', key: 'admin.users.delete', name: 'Delete Users', description: 'Delete users', module: 'admin' },
  { id: 'p5', key: 'admin.roles.view', name: 'View Roles', description: 'View roles', module: 'admin' },
  { id: 'p6', key: 'admin.roles.edit', name: 'Edit Roles', description: 'Create and edit roles', module: 'admin' },
  { id: 'p7', key: 'admin.permissions.view', name: 'View Permissions', description: 'View permissions', module: 'admin' },
  { id: 'p8', key: 'admin.audit.view', name: 'View Audit Logs', description: 'View audit logs', module: 'admin' },
  { id: 'p9', key: 'settings.edit', name: 'Edit Settings', description: 'Edit own settings', module: 'settings' },
  { id: 'p10', key: 'notifications.manage', name: 'Manage Notifications', description: 'Manage notification preferences', module: 'notifications' },
];

export const MOCK_ROLES: Role[] = [
  {
    id: 'r1', name: 'admin', description: 'Full system administrator',
    permissions: MOCK_PERMISSIONS.map((p) => p.key),
    isSystem: true, createdAt: '2025-01-01T00:00:00Z', updatedAt: '2025-01-01T00:00:00Z',
  },
  {
    id: 'r2', name: 'editor', description: 'Content editor with limited admin access',
    permissions: ['admin.users.view', 'settings.edit', 'notifications.manage'],
    isSystem: false, createdAt: '2025-01-01T00:00:00Z', updatedAt: '2025-06-15T00:00:00Z',
  },
  {
    id: 'r3', name: 'user', description: 'Standard user',
    permissions: ['settings.edit', 'notifications.manage'],
    isSystem: true, createdAt: '2025-01-01T00:00:00Z', updatedAt: '2025-01-01T00:00:00Z',
  },
  {
    id: 'r4', name: 'viewer', description: 'Read-only access',
    permissions: ['settings.edit'],
    isSystem: false, createdAt: '2025-03-01T00:00:00Z', updatedAt: '2025-03-01T00:00:00Z',
  },
];
