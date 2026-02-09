import { Injectable, inject, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { StorageService } from '@enterprise/shared/data-access';
import { User, LoginRequest, AuthTokens } from '@enterprise/shared/models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly router = inject(Router);
  private readonly storage = inject(StorageService);

  readonly currentUser = signal<User | null>(this.getStoredUser());
  readonly isAuthenticated = computed(() => !!this.currentUser());
  readonly userFullName = computed(() => {
    const user = this.currentUser();
    return user ? `${user.firstName} ${user.lastName}` : '';
  });

  login(credentials: LoginRequest): void {
    // Mock login - in production this would call an API
    const mockUser: User = {
      id: '1',
      email: credentials.email,
      firstName: 'John',
      lastName: 'Doe',
      roles: ['admin'],
      permissions: ['users:read', 'users:write', 'settings:read', 'settings:write'],
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const tokens: AuthTokens = {
      accessToken: 'mock-access-token',
      refreshToken: 'mock-refresh-token',
      expiresIn: 3600,
    };

    this.storage.setItem('auth_user', mockUser);
    this.storage.setItem('auth_tokens', tokens);
    this.currentUser.set(mockUser);
    this.router.navigate(['/dashboard']);
  }

  logout(): void {
    this.storage.removeItem('auth_user');
    this.storage.removeItem('auth_tokens');
    this.currentUser.set(null);
    this.router.navigate(['/auth/login']);
  }

  private getStoredUser(): User | null {
    return this.storage.getItem<User>('auth_user');
  }
}
