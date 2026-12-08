import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LoginAdminDto, RegisterAdminDto, Admin } from './models/admin';
import { Router } from '@angular/router';
import { Observable, map, tap } from 'rxjs';
import { environment } from '../../environments/environment.development';

interface AuthResponse {
  token: string;
  user: Admin;
}

@Injectable({
  providedIn: 'root',
})
export class AuthCustomService {
  private readonly apiUrl = `${environment.apiUri}/auth`;
  private http = inject(HttpClient);
  private router = inject(Router);
  // Private, writable state: only this service can change it
  private readonly _token = signal<string | null>(null);
  private readonly _currentUser = signal<Admin | null>(null);
  // Public, read-only state for components to use
  readonly currentUser = this._currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this._token() !== null);
  private expiryTimer?: ReturnType<typeof setTimeout>;

  get token(): string | null {
    return this._token();
  }

  addUser(admin: RegisterAdminDto): Observable<Admin> {
    return this.http.post<Admin>(`${this.apiUrl}/register`, admin);
  }

  login(adminCredentials: LoginAdminDto): Observable<Admin> {
    return this.http
      .post<AuthResponse>(`${this.apiUrl}/login`, adminCredentials)
      .pipe(
        tap(res => {
          this._token.set(res.token);
          this._currentUser.set(res.user);
          this.startExpiryTimer(res.token);
        }),
        map(res => res.user)
      );
  }

  logout(): void {
    clearTimeout(this.expiryTimer);
    this._token.set(null);
    this._currentUser.set(null);
    this.router.navigate(['/']);
  }

  // Reads the payload in the token and sets a timer based on the expiry
  private startExpiryTimer(token: string): void {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(atob(base64));
    const msLeft = payload.exp * 1000 - Date.now();
    clearTimeout(this.expiryTimer);
    this.expiryTimer = setTimeout(() => this.logout(), msLeft);
  }
}