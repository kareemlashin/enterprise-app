import { Notification } from '@enterprise/shared/models';

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    title: 'New user registered',
    message: 'Jane Smith has registered a new account.',
    type: 'info',
    read: false,
    actionUrl: '/admin/users',
    createdAt: '2026-02-08T09:00:00Z',
  },
  {
    id: '2',
    title: 'System update completed',
    message: 'The system has been updated to version 2.5.0.',
    type: 'success',
    read: false,
    createdAt: '2026-02-07T22:00:00Z',
  },
  {
    id: '3',
    title: 'Storage limit warning',
    message: 'You are using 85% of your storage quota.',
    type: 'warning',
    read: true,
    actionUrl: '/settings',
    createdAt: '2026-02-06T14:30:00Z',
  },
  {
    id: '4',
    title: 'Failed login attempt',
    message: 'There was a failed login attempt on your account from IP 192.168.1.100.',
    type: 'error',
    read: true,
    createdAt: '2026-02-05T08:15:00Z',
  },
  {
    id: '5',
    title: 'Scheduled maintenance',
    message: 'System maintenance is scheduled for Feb 15, 2026.',
    type: 'system',
    read: false,
    createdAt: '2026-02-04T12:00:00Z',
  },
];
