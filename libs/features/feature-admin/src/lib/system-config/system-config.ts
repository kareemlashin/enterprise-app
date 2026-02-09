import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface FeatureFlag {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
}

interface EmailSettings {
  smtpHost: string;
  smtpPort: number;
  senderEmail: string;
  senderName: string;
}

interface MaintenanceSettings {
  message: string;
  scheduledTime: string;
}

@Component({
  selector: 'app-system-config-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './system-config.html',
  styleUrl: './system-config.scss',
})
export class SystemConfigPage {
  featureFlags = signal<FeatureFlag[]>([
    {
      id: 'maintenance_mode',
      label: 'Maintenance Mode',
      description: 'Put the system in maintenance mode',
      enabled: false,
    },
    {
      id: 'user_registration',
      label: 'User Registration',
      description: 'Allow new users to register',
      enabled: true,
    },
    {
      id: 'email_notifications',
      label: 'Email Notifications',
      description: 'Send email notifications to users',
      enabled: true,
    },
    {
      id: 'two_factor_auth',
      label: 'Two-Factor Authentication',
      description: 'Require 2FA for all users',
      enabled: false,
    },
    {
      id: 'api_access',
      label: 'API Access',
      description: 'Enable external API access',
      enabled: true,
    },
    {
      id: 'dark_mode_default',
      label: 'Dark Mode Default',
      description: 'Use dark mode as default theme',
      enabled: false,
    },
  ]);

  emailSettings = signal<EmailSettings>({
    smtpHost: 'smtp.enterprise.com',
    smtpPort: 587,
    senderEmail: 'noreply@enterprise.com',
    senderName: 'Enterprise App',
  });

  maintenanceSettings = signal<MaintenanceSettings>({
    message: 'System is currently under maintenance. We will be back soon.',
    scheduledTime: '',
  });

  isSaving = signal(false);
  saveSuccess = signal(false);

  toggleFeature(id: string): void {
    this.featureFlags.update((flags) =>
      flags.map((flag) =>
        flag.id === id ? { ...flag, enabled: !flag.enabled } : flag
      )
    );
  }

  updateEmailSettings(field: keyof EmailSettings, value: string | number): void {
    this.emailSettings.update((settings) => ({
      ...settings,
      [field]: value,
    }));
  }

  updateMaintenanceSettings(field: keyof MaintenanceSettings, value: string): void {
    this.maintenanceSettings.update((settings) => ({
      ...settings,
      [field]: value,
    }));
  }

  async saveConfiguration(): Promise<void> {
    this.isSaving.set(true);
    this.saveSuccess.set(false);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log('Saving configuration:', {
      featureFlags: this.featureFlags(),
      emailSettings: this.emailSettings(),
      maintenanceSettings: this.maintenanceSettings(),
    });

    this.isSaving.set(false);
    this.saveSuccess.set(true);

    // Reset success message after 3 seconds
    setTimeout(() => {
      this.saveSuccess.set(false);
    }, 3000);
  }
}
