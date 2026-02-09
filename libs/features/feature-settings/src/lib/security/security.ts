import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ButtonComponent, InputComponent, ToggleComponent } from '@enterprise/design-system';

interface SecuritySettings {
  twoFactorEnabled: boolean;
  sessionTimeout: number;
  loginNotifications: boolean;
}

interface ActiveSession {
  id: string;
  browser: string;
  device: string;
  location: string;
  ipAddress: string;
  lastActive: string;
  current: boolean;
}

@Component({
  selector: 'app-security-settings-page',
  imports: [RouterLink, RouterLinkActive, ButtonComponent, InputComponent, ToggleComponent],
  templateUrl: './security.html',
  styleUrl: './security.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecuritySettingsPage {
  securitySettings = signal<SecuritySettings>({
    twoFactorEnabled: true,
    sessionTimeout: 30,
    loginNotifications: true,
  });

  currentPassword = signal('');
  newPassword = signal('');
  confirmPassword = signal('');

  activeSessions = signal<ActiveSession[]>([
    {
      id: '1',
      browser: 'Chrome on macOS',
      device: 'MacBook Pro',
      location: 'New York, US',
      ipAddress: '192.168.1.100',
      lastActive: '2 minutes ago',
      current: true,
    },
    {
      id: '2',
      browser: 'Safari on iOS',
      device: 'iPhone 14 Pro',
      location: 'New York, US',
      ipAddress: '192.168.1.105',
      lastActive: '1 hour ago',
      current: false,
    },
    {
      id: '3',
      browser: 'Firefox on Windows',
      device: 'Desktop PC',
      location: 'San Francisco, US',
      ipAddress: '10.0.0.45',
      lastActive: '2 days ago',
      current: false,
    },
  ]);

  updateSecurity(field: keyof SecuritySettings, value: boolean | number): void {
    this.securitySettings.update(settings => ({
      ...settings,
      [field]: value,
    }));
  }

  changePassword(): void {
    const current = this.currentPassword();
    const newPass = this.newPassword();
    const confirm = this.confirmPassword();

    if (!current || !newPass || !confirm) {
      console.error('All password fields are required');
      return;
    }

    if (newPass !== confirm) {
      console.error('New passwords do not match');
      return;
    }

    console.log('Changing password...');
    // Reset form
    this.currentPassword.set('');
    this.newPassword.set('');
    this.confirmPassword.set('');
  }

  revokeSession(sessionId: string): void {
    this.activeSessions.update(sessions =>
      sessions.filter(s => s.id !== sessionId)
    );
    console.log('Revoked session:', sessionId);
  }

  revokeAllSessions(): void {
    this.activeSessions.update(sessions =>
      sessions.filter(s => s.current)
    );
    console.log('Revoked all sessions except current');
  }
}
