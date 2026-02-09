import { AuditLog } from '@enterprise/shared/models';

export const MOCK_AUDIT_LOGS: AuditLog[] = [
  { id: 'a1', action: 'login', resource: 'auth', resourceId: '1', userId: '1', userName: 'John Admin', details: 'Logged in from Chrome on macOS', ipAddress: '192.168.1.10', userAgent: 'Chrome/120', createdAt: '2026-02-09T08:00:00Z' },
  { id: 'a2', action: 'create', resource: 'user', resourceId: '6', userId: '1', userName: 'John Admin', details: 'Created user Sarah Connor', ipAddress: '192.168.1.10', userAgent: 'Chrome/120', createdAt: '2026-02-09T07:30:00Z' },
  { id: 'a3', action: 'permission_change', resource: 'role', resourceId: 'r2', userId: '1', userName: 'John Admin', details: 'Updated editor role permissions', ipAddress: '192.168.1.10', userAgent: 'Chrome/120', createdAt: '2026-02-08T16:00:00Z' },
  { id: 'a4', action: 'update', resource: 'settings', resourceId: 'general', userId: '2', userName: 'Jane Smith', details: 'Changed notification preferences', ipAddress: '192.168.1.20', userAgent: 'Firefox/119', createdAt: '2026-02-08T14:20:00Z' },
  { id: 'a5', action: 'delete', resource: 'user', resourceId: '7', userId: '1', userName: 'John Admin', details: 'Deleted user inactive-test', ipAddress: '192.168.1.10', userAgent: 'Chrome/120', createdAt: '2026-02-08T11:00:00Z' },
  { id: 'a6', action: 'export', resource: 'report', resourceId: 'q4-2025', userId: '2', userName: 'Jane Smith', details: 'Exported Q4 2025 analytics report', ipAddress: '192.168.1.20', userAgent: 'Firefox/119', createdAt: '2026-02-07T09:15:00Z' },
  { id: 'a7', action: 'settings_change', resource: 'system', resourceId: 'email', userId: '1', userName: 'John Admin', details: 'Updated SMTP configuration', ipAddress: '192.168.1.10', userAgent: 'Chrome/120', createdAt: '2026-02-07T08:00:00Z' },
  { id: 'a8', action: 'role_change', resource: 'user', resourceId: '3', userId: '1', userName: 'John Admin', details: 'Assigned editor role to Bob Johnson', ipAddress: '192.168.1.10', userAgent: 'Chrome/120', createdAt: '2026-02-06T15:45:00Z' },
  { id: 'a9', action: 'login', resource: 'auth', resourceId: '3', userId: '3', userName: 'Bob Johnson', details: 'Logged in from Safari on iOS', ipAddress: '10.0.0.5', userAgent: 'Safari/17', createdAt: '2026-02-06T10:00:00Z' },
  { id: 'a10', action: 'logout', resource: 'auth', resourceId: '2', userId: '2', userName: 'Jane Smith', details: 'Session expired', ipAddress: '192.168.1.20', userAgent: 'Firefox/119', createdAt: '2026-02-05T18:30:00Z' },
];
