import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="auth-layout">
      <div class="auth-layout__panel">
        <div class="auth-layout__panel-bg"></div>
        <div class="auth-layout__brand">
          <div class="auth-layout__logo">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <rect width="40" height="40" rx="10" fill="rgba(255,255,255,0.15)"/>
              <path d="M12 28V12h10.5c1.7 0 3 .5 4 1.4 1 1 1.5 2.2 1.5 3.6 0 1-.3 1.9-.8 2.6-.5.7-1.2 1.3-2 1.6.9.3 1.7.8 2.3 1.7.6.8.9 1.8.9 2.9 0 1.6-.5 2.9-1.6 3.8-1 1-2.4 1.4-4.2 1.4H12zm4-9.5h6c.7 0 1.3-.2 1.7-.6.5-.4.7-1 .7-1.6 0-.7-.2-1.2-.7-1.6-.4-.4-1-.6-1.7-.6h-6v4.4zm0 6.5h6.5c.8 0 1.4-.2 1.9-.7.5-.4.7-1 .7-1.7 0-.7-.2-1.3-.7-1.7-.5-.5-1.1-.7-1.9-.7H16V25z" fill="white"/>
            </svg>
          </div>
          <h1 class="auth-layout__title">Enterprise</h1>
          <p class="auth-layout__subtitle">Powerful tools to manage your business, teams, and workflows with confidence.</p>
          <div class="auth-layout__features">
            <div class="auth-layout__feature">
              <span class="auth-layout__feature-icon">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M10 1a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm4.3 7.3-5 5a1 1 0 0 1-1.4 0l-2-2a1 1 0 1 1 1.4-1.4L8.6 11l4.3-4.3a1 1 0 1 1 1.4 1.4z"/></svg>
              </span>
              <span>Role-based access control</span>
            </div>
            <div class="auth-layout__feature">
              <span class="auth-layout__feature-icon">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M10 1a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm4.3 7.3-5 5a1 1 0 0 1-1.4 0l-2-2a1 1 0 1 1 1.4-1.4L8.6 11l4.3-4.3a1 1 0 1 1 1.4 1.4z"/></svg>
              </span>
              <span>Real-time analytics dashboard</span>
            </div>
            <div class="auth-layout__feature">
              <span class="auth-layout__feature-icon">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M10 1a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm4.3 7.3-5 5a1 1 0 0 1-1.4 0l-2-2a1 1 0 1 1 1.4-1.4L8.6 11l4.3-4.3a1 1 0 1 1 1.4 1.4z"/></svg>
              </span>
              <span>Secure team management</span>
            </div>
          </div>
        </div>
      </div>
      <div class="auth-layout__content">
        <div class="auth-layout__form-container">
          <router-outlet />
        </div>
        <footer class="auth-layout__footer">
          <span>&copy; 2026 Enterprise. All rights reserved.</span>
        </footer>
      </div>
    </div>
  `,
  styleUrl: './auth-layout.scss',
})
export class AuthLayout {}
