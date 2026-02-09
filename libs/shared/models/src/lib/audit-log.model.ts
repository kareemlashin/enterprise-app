export interface AuditLog {
  id: string;
  action: AuditAction;
  resource: string;
  resourceId: string;
  userId: string;
  userName: string;
  details: string;
  ipAddress: string;
  userAgent: string;
  createdAt: string;
}

export type AuditAction =
  | 'create'
  | 'update'
  | 'delete'
  | 'login'
  | 'logout'
  | 'export'
  | 'import'
  | 'permission_change'
  | 'role_change'
  | 'settings_change';
