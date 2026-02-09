import { Team, SalesHighlight, BlockedUser, Space } from '@enterprise/shared/models';

export const MOCK_TEAMS: Team[] = [
  {
    id: '1',
    name: 'Product Management',
    description: 'Product development & lifecycle',
    rating: 5,
    lastModified: '21 Oct, 2024',
    members: [
      { id: 'm1', name: 'Sarah K', color: '#e8a87c' },
      { id: 'm2', name: 'Mike L', color: '#41b3a3' },
      { id: 'm3', name: 'Anna R', color: '#c38d9e' },
    ],
  },
  {
    id: '2',
    name: 'Marketing Team',
    description: 'Campaigns & market analysis',
    rating: 3,
    lastModified: '15 Oct, 2024',
    members: [
      { id: 'm4', name: 'Emily J', color: '#e27d60' },
      { id: 'm5', name: 'Oscar P', color: '#8d8741' },
    ],
  },
  {
    id: '3',
    name: 'HR Department',
    description: 'Talent acquisition, employee welfare',
    rating: 5,
    lastModified: '10 Oct, 2024',
    members: [
      { id: 'm6', name: 'David W', color: '#659dbd' },
      { id: 'm7', name: 'Lisa M', color: '#daad86' },
      { id: 'm8', name: 'Tom H', color: '#bc986a' },
    ],
  },
  {
    id: '4',
    name: 'Sales Division',
    description: 'Customer relations, sales strategy',
    rating: 5,
    lastModified: '05 Oct, 2024',
    members: [
      { id: 'm9', name: 'Rachel G', color: '#a2836e' },
    ],
  },
];

export const MOCK_SALES_HIGHLIGHTS: SalesHighlight[] = [
  { channel: 'Online Store', icon: 'globe', amount: 172000, change: 3.9, changeType: 'increase' },
  { channel: 'Facebook', icon: 'facebook', amount: 85000, change: 0.7, changeType: 'decrease' },
  { channel: 'Instagram', icon: 'instagram', amount: 36000, change: 8.2, changeType: 'increase' },
  { channel: 'Google', icon: 'google', amount: 26000, change: 8.2, changeType: 'increase' },
  { channel: 'Retail', icon: 'store', amount: 7000, change: 0.7, changeType: 'decrease' },
];

export const MOCK_BLOCKED_USERS: BlockedUser[] = [
  { id: 'b1', name: 'Esther Howard', commits: 6, color: '#e8a87c' },
  { id: 'b2', name: 'Tyler Hero', commits: 29, color: '#41b3a3' },
  { id: 'b3', name: 'Arlene McCoy', commits: 34, color: '#c38d9e' },
];

export const MOCK_SPACES: Space[] = [
  { id: 's1', name: 'Metrics Hub', icon: 'chart', color: '#6366f1' },
  { id: 's2', name: 'Data Lab', icon: 'database', color: '#10b981' },
  { id: 's3', name: 'Creative Commons', icon: 'palette', color: '#f59e0b' },
  { id: 's4', name: 'KPI Monitor', icon: 'gauge', color: '#ef4444' },
];
