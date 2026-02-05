import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);

  login(data: any) {
    return this.http.post(`${environment.apiUrl}/auth/login`, data);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }
}
