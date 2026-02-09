import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-forbidden',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="error-page">
      <div class="error-page__code">403</div>
      <h1 class="error-page__title">Access denied</h1>
      <p class="error-page__message">You don't have permission to access this resource.</p>
      <a class="error-page__link" routerLink="/dashboard">Go to Dashboard</a>
    </div>
  `,
  styles: [`
    .error-page {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      text-align: center;
      padding: 2rem;
      background-color: var(--ds-color-bg-primary);
    }
    .error-page__code {
      font-size: 6rem;
      font-weight: 800;
      color: var(--ds-color-danger);
      line-height: 1;
      letter-spacing: -0.04em;
    }
    .error-page__title {
      font-size: 1.5rem;
      font-weight: 600;
      color: var(--ds-color-text-primary);
      margin: 1rem 0 0.5rem;
    }
    .error-page__message {
      color: var(--ds-color-text-secondary);
      margin: 0 0 2rem;
      max-width: 400px;
    }
    .error-page__link {
      display: inline-flex;
      padding: 0.75rem 1.5rem;
      background-color: var(--ds-color-primary);
      color: var(--ds-color-text-inverse);
      border-radius: 8px;
      text-decoration: none;
      font-weight: 500;
      transition: background-color 150ms ease;
    }
    .error-page__link:hover {
      background-color: var(--ds-color-primary-hover);
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ForbiddenPage {}
