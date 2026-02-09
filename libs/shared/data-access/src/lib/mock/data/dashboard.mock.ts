import { KpiData, ActivityItem, DashboardWidget } from '@enterprise/shared/models';

export const MOCK_KPIS: KpiData[] = [
  { key: 'users', label: 'Total Users', value: 12450, previousValue: 11200, change: 11.2, changeType: 'increase', format: 'number' },
  { key: 'revenue', label: 'Revenue', value: 284500, previousValue: 256000, change: 11.1, changeType: 'increase', format: 'currency' },
  { key: 'active', label: 'Active Sessions', value: 1893, previousValue: 2100, change: -9.9, changeType: 'decrease', format: 'number' },
  { key: 'conversion', label: 'Conversion Rate', value: 3.24, previousValue: 2.98, change: 8.7, changeType: 'increase', format: 'percentage' },
];

export const MOCK_ACTIVITY: ActivityItem[] = [
  { id: '1', type: 'user', message: 'Created a new account', userId: '2', userName: 'Jane Smith', createdAt: '2026-02-08T09:30:00Z' },
  { id: '2', type: 'settings', message: 'Updated security settings', userId: '1', userName: 'John Admin', createdAt: '2026-02-08T08:15:00Z' },
  { id: '3', type: 'export', message: 'Exported user data report', userId: '3', userName: 'Bob Johnson', createdAt: '2026-02-07T16:45:00Z' },
  { id: '4', type: 'role', message: 'Assigned Editor role to user', userId: '1', userName: 'John Admin', createdAt: '2026-02-07T14:20:00Z' },
  { id: '5', type: 'login', message: 'Logged in from new device', userId: '4', userName: 'Alice Williams', createdAt: '2026-02-07T10:00:00Z' },
];

export const MOCK_WIDGETS: DashboardWidget[] = [
  { id: 'w1', type: 'kpi', title: 'Key Metrics', visible: true, order: 1 },
  { id: 'w2', type: 'chart', title: 'Revenue Trend', visible: true, order: 2 },
  { id: 'w3', type: 'activity', title: 'Recent Activity', visible: true, order: 3 },
  { id: 'w4', type: 'quick-actions', title: 'Quick Actions', visible: true, order: 4 },
  { id: 'w5', type: 'table', title: 'Top Users', visible: true, order: 5 },
];
