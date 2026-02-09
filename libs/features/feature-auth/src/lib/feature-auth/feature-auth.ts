import {
  Component,
  ChangeDetectionStrategy,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonComponent, InputComponent } from '@enterprise/design-system';
import { AuthService } from '@enterprise/shared/auth';

@Component({
  selector: 'app-feature-auth',
  standalone: true,
  imports: [FormsModule, RouterLink, ButtonComponent, InputComponent],
  templateUrl: './feature-auth.html',
  styleUrl: './feature-auth.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureAuth {
  private readonly auth = inject(AuthService);

  readonly email = signal('');
  readonly password = signal('');
  readonly isLoading = signal(false);
  readonly errorMessage = signal('');

  onLogin(): void {
    if (!this.email() || !this.password()) {
      this.errorMessage.set('Please enter your email and password');
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');

    // Simulate API delay
    setTimeout(() => {
      this.auth.login({ email: this.email(), password: this.password() });
      this.isLoading.set(false);
    }, 800);
  }
}
