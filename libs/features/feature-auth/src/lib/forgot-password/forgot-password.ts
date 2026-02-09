import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonComponent, InputComponent } from '@enterprise/design-system';

@Component({
  selector: 'app-forgot-password-page',
  standalone: true,
  imports: [FormsModule, RouterLink, ButtonComponent, InputComponent],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ForgotPasswordPage {
  readonly email = signal('');
  readonly isLoading = signal(false);
  readonly errorMessage = signal('');
  readonly isSuccess = signal(false);

  onSubmit(): void {
    if (!this.email()) {
      this.errorMessage.set('Please enter your email address');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(this.email())) {
      this.errorMessage.set('Please enter a valid email address');
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');

    setTimeout(() => {
      // Mock API call - in real app this would call auth service
      this.isLoading.set(false);
      this.isSuccess.set(true);
    }, 800);
  }

  onTryAgain(): void {
    this.isSuccess.set(false);
    this.email.set('');
    this.errorMessage.set('');
  }
}
