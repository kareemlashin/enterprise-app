export interface TeamMemberDetail {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: 'online' | 'offline' | 'away';
  avatar?: string;
  color: string;
  joinedAt: string;
  location: string;
}

export const MOCK_TEAM_MEMBERS: TeamMemberDetail[] = [
  { id: '1', name: 'John Admin', email: 'john@enterprise.com', role: 'Admin', department: 'Engineering', status: 'online', color: '#6366f1', joinedAt: '2025-01-01', location: 'San Francisco, US' },
  { id: '2', name: 'Jane Smith', email: 'jane@enterprise.com', role: 'Designer', department: 'Design', status: 'online', color: '#10b981', joinedAt: '2025-03-15', location: 'London, UK' },
  { id: '3', name: 'Bob Johnson', email: 'bob@enterprise.com', role: 'Developer', department: 'Engineering', status: 'away', color: '#f59e0b', joinedAt: '2025-06-01', location: 'Berlin, DE' },
  { id: '4', name: 'Alice Williams', email: 'alice@enterprise.com', role: 'Developer', department: 'Engineering', status: 'offline', color: '#ef4444', joinedAt: '2025-08-20', location: 'Tokyo, JP' },
  { id: '5', name: 'Charlie Brown', email: 'charlie@enterprise.com', role: 'DevOps', department: 'Infrastructure', status: 'online', color: '#8b5cf6', joinedAt: '2025-04-10', location: 'Toronto, CA' },
  { id: '6', name: 'Diana Prince', email: 'diana@enterprise.com', role: 'PM', department: 'Product', status: 'online', color: '#ec4899', joinedAt: '2025-09-01', location: 'New York, US' },
  { id: '7', name: 'Edward Chen', email: 'edward@enterprise.com', role: 'Developer', department: 'Engineering', status: 'away', color: '#06b6d4', joinedAt: '2025-11-15', location: 'Singapore, SG' },
  { id: '8', name: 'Fatima Al-Rashid', email: 'fatima@enterprise.com', role: 'QA Engineer', department: 'Quality', status: 'online', color: '#84cc16', joinedAt: '2025-07-10', location: 'Dubai, AE' },
];
