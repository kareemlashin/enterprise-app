import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ButtonComponent, InputComponent, ToggleComponent, ThemeService } from '@enterprise/design-system';

interface ProfileSettings {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  bio: string;
  avatar: string;
}

interface AppearanceSettings {
  theme: 'light' | 'dark' | 'system';
  language: string;
  dateFormat: string;
  timezone: string;
  compactMode: boolean;
}

@Component({
  selector: 'app-general-settings-page',
  imports: [RouterLink, RouterLinkActive, ButtonComponent, InputComponent, ToggleComponent],
  templateUrl: './general.html',
  styleUrl: './general.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GeneralSettingsPage {
  profileSettings = signal<ProfileSettings>({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    bio: 'Senior Product Manager with 10+ years of experience building enterprise applications.',
    avatar: 'JD',
  });

  appearanceSettings = signal<AppearanceSettings>({
    theme: 'light',
    language: 'en',
    dateFormat: 'MM/DD/YYYY',
    timezone: 'America/New_York',
    compactMode: false,
  });

  languages = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Spanish' },
    { value: 'fr', label: 'French' },
    { value: 'de', label: 'German' },
  ];

  timezones = [
    { value: 'America/New_York', label: 'Eastern Time (ET)' },
    { value: 'America/Chicago', label: 'Central Time (CT)' },
    { value: 'America/Denver', label: 'Mountain Time (MT)' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
    { value: 'Europe/London', label: 'London (GMT)' },
    { value: 'Europe/Paris', label: 'Paris (CET)' },
    { value: 'Asia/Tokyo', label: 'Tokyo (JST)' },
  ];

  constructor(public themeService: ThemeService) {}

  updateProfile(field: keyof ProfileSettings, value: string): void {
    this.profileSettings.update(settings => ({
      ...settings,
      [field]: value,
    }));
  }

  updateAppearance(field: keyof AppearanceSettings, value: string | boolean): void {
    this.appearanceSettings.update(settings => ({
      ...settings,
      [field]: value,
    }));
  }

  setTheme(theme: 'light' | 'dark' | 'system'): void {
    this.updateAppearance('theme', theme);
    if (theme === 'dark') {
      this.themeService.setTheme('dark');
    } else if (theme === 'light') {
      this.themeService.setTheme('light');
    }
  }

  saveChanges(): void {
    console.log('Saving settings:', {
      profile: this.profileSettings(),
      appearance: this.appearanceSettings(),
    });
  }
}
