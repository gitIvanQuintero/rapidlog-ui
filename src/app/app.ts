import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './auth/auth';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  constructor(private auth: AuthService) {}
  protected readonly title = signal('rapidlog-ui');

  logout() {
    this.auth.logout();
  }
}
