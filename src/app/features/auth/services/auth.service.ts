import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import { User, LoginCredentials, RegisterData, AuthResponse } from '../../../core/models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(ApiService);

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    return this.api.post<AuthResponse>('/auth/login', credentials);
  }

  register(data: RegisterData): Observable<AuthResponse> {
    return this.api.post<AuthResponse>('/auth/register', data);
  }

  logout(): Observable<void> {
    return this.api.post<void>('/auth/logout', {});
  }

  getCurrentUser(): Observable<User> {
    return this.api.get<User>('/auth/me');
  }
}