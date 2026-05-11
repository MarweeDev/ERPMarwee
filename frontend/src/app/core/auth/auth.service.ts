import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, map, tap } from 'rxjs';
import { API_BASE_URL } from '../api/api.config';
import { ApiResponse } from '../api/api.service';

export interface AuthUser {
  id: string;
  email: string;
  role: string;
  fullName: string;
}

interface LoginResponse {
  token: string;
  user: AuthUser;
}

const tokenKey = 'erpmarwee_token';
const userKey = 'erpmarwee_user';

function storage() {
  return typeof localStorage === 'undefined' ? null : localStorage;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly userSubject = new BehaviorSubject<AuthUser | null>(this.getStoredUser());
  public readonly user$ = this.userSubject.asObservable();

  constructor(
    private readonly http: HttpClient,
    private readonly router: Router
  ) {}

  public login(email: string, password: string) {
    return this.http.post<ApiResponse<LoginResponse>>(`${API_BASE_URL}/auth/login`, { email, password }).pipe(
      tap((response) => {
        storage()?.setItem(tokenKey, response.data.token);
        storage()?.setItem(userKey, JSON.stringify(response.data.user));
        this.userSubject.next(response.data.user);
      }),
      map((response) => response.data.user)
    );
  }

  public logout() {
    storage()?.removeItem(tokenKey);
    storage()?.removeItem(userKey);
    this.userSubject.next(null);
    this.router.navigate(['/login']);
  }

  public getToken() {
    return storage()?.getItem(tokenKey) ?? null;
  }

  public isAuthenticated() {
    return Boolean(this.getToken());
  }

  private getStoredUser() {
    const raw = storage()?.getItem(userKey);
    return raw ? JSON.parse(raw) as AuthUser : null;
  }
}
