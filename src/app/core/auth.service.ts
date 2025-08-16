import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export type User = { id: number; name: string; email: string; role: 'user' | 'admin' };

@Injectable({ providedIn: 'root' })
export class AuthService {
  // Proxy forwards /api/* -> http://localhost/blog-api
  private API = '/api';

  constructor(private http: HttpClient) {}

  async register(name: string, email: string, password: string, role: 'user' | 'admin' = 'user'): Promise<void> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
    const body = new URLSearchParams({ name, email, password, role }).toString();
    await firstValueFrom(this.http.post(`${this.API}/register.php`, body, { headers, responseType: 'text' }));
  }

  async login(email: string, password: string): Promise<void> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
    const body = new URLSearchParams({ email, password }).toString();
    const res = await firstValueFrom(this.http.post<{ token: string }>(`${this.API}/login.php`, body, { headers }));
    if (!res?.token) throw new Error('No token returned');
    localStorage.setItem('token', res.token);
  }

  async me(): Promise<User | null> {
    const token = localStorage.getItem('token');
    if (!token) return null;
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    const me = await firstValueFrom(this.http.get<User>(`${this.API}/me.php`, { headers }));
    return me ?? null;
  }

  logout(): void { localStorage.removeItem('token'); }
  isLoggedIn(): boolean { return !!localStorage.getItem('token'); }
}
