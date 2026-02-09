export interface DashboardWidget {
  id: string;
  type: WidgetType;
  title: string;
  visible: boolean;
  order: number;
  config?: Record<string, unknown>;
}

export type WidgetType = 'kpi' | 'chart' | 'table' | 'activity' | 'quick-actions';

export interface KpiData {
  key: string;
  label: string;
  value: number;
  previousValue?: number;
  change?: number;
  changeType?: 'increase' | 'decrease' | 'neutral';
  format: 'number' | 'currency' | 'percentage';
}

export interface ActivityItem {
  id: string;
  type: string;
  message: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  createdAt: string;
}

export interface ChartData {
  labels: string[];
  datasets: ChartDataset[];
}

export interface ChartDataset {
  label: string;
  data: number[];
  color?: string;
}

export interface Team {
  id: string;
  name: string;
  description: string;
  rating: number;
  lastModified: string;
  members: TeamMember[];
}

export interface TeamMember {
  id: string;
  name: string;
  avatar?: string;
  color?: string;
}

export interface SalesHighlight {
  channel: string;
  icon: string;
  amount: number;
  change: number;
  changeType: 'increase' | 'decrease';
}

export interface BlockedUser {
  id: string;
  name: string;
  avatar?: string;
  color?: string;
  commits: number;
}

export interface NavSection {
  label: string;
  icon: string;
  path?: string;
  children?: { label: string; path: string }[];
}

export interface Space {
  id: string;
  name: string;
  icon: string;
  color: string;
}
