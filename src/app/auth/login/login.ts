import { Component } from '@angular/core';
import { AuthService, LoginRequest } from '../auth';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';

  constructor(
    private auth: AuthService,
    private router: Router,
  ) {}

  submit() {
    const payload: LoginRequest = { email: this.email, password: this.password };
    this.auth.login(payload).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: () => (this.error = 'Credenciales inválidas o cuenta bloqueada'),
    });
  }
}
