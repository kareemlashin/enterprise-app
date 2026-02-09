export interface ActivityEvent {
  id: string;
  type: ActivityEventType;
  message: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  userColor?: string;
  target?: string;
  createdAt: string;
}

export type ActivityEventType = 'user' | 'project' | 'system' | 'security' | 'deployment' | 'integration';
