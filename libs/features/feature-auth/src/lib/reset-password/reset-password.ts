import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonComponent, InputComponent } from '@enterprise/design-system';

@Component({
  selector: 'app-reset-password-page',
  standalone: true,
  imports: [FormsModule, RouterLink, ButtonComponent, InputComponent],
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResetPasswordPage {
  readonly newPassword = signal('');
  readonly confirmPassword = signal('');
  readonly isLoading = signal(false);
  readonly errorMessage = signal('');
  readonly isSuccess = signal(false);

  onSubmit(): void {
    if (!this.newPassword() || !this.confirmPassword()) {
      this.errorMessage.set('Please fill in all fields');
      return;
    }

    if (this.newPassword().length < 8) {
      this.errorMessage.set('Password must be at least 8 characters');
      return;
    }

    if (this.newPassword() !== this.confirmPassword()) {
      this.errorMessage.set('Passwords do not match');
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
}
