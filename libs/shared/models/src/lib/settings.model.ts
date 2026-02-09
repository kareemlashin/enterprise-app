export interface UserSettings {
  profile: ProfileSettings;
  security: SecuritySettings;
  appearance: AppearanceSettings;
  notifications: NotificationSettings;
}

export interface ProfileSettings {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  bio: string;
  avatar: string;
}

export interface SecuritySettings {
  twoFactorEnabled: boolean;
  sessionTimeout: number;
  loginNotifications: boolean;
}

export interface AppearanceSettings {
  theme: 'light' | 'dark' | 'system';
  language: string;
  dateFormat: string;
  timezone: string;
  compactMode: boolean;
}

export interface NotificationSettings {
  email: boolean;
  push: boolean;
  inApp: boolean;
  digest: 'instant' | 'daily' | 'weekly' | 'none';
  mentions: boolean;
  updates: boolean;
}
