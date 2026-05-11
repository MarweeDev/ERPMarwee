import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  public isLoading = false;
  public errorMessage = '';
  public readonly form;

  constructor(
    private readonly fb: FormBuilder,
    private readonly auth: AuthService,
    private readonly router: Router
  ) {
    this.form = this.fb.group({
      email: ['admin@marwee.co', [Validators.required, Validators.email]],
      password: ['Admin123*', [Validators.required, Validators.minLength(6)]]
    });
  }

  public submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { email, password } = this.form.getRawValue();
    this.isLoading = true;
    this.errorMessage = '';

    this.auth.login(email ?? '', password ?? '').subscribe({
      next: () => this.router.navigate(['/admin/dashboard']),
      error: () => {
        this.errorMessage = 'Credenciales invalidas o API no disponible.';
        this.isLoading = false;
      }
    });
  }
}
