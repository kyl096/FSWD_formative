import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ChatService {
  private API = '/api';

  constructor(private http: HttpClient) {}

  async ask(message: string): Promise<{ reply: string }> {
    const token = localStorage.getItem('token');
    const headersObj: Record<string, string> = {
      'Content-Type': 'application/x-www-form-urlencoded'
    };
    if (token) headersObj['Authorization'] = `Bearer ${token}`;
    const headers = new HttpHeaders(headersObj);
    const body = new URLSearchParams({ message }).toString();

    return await firstValueFrom(
      this.http.post<{ reply: string }>(`${this.API}/chatbot.php`, body, { headers })
    );
  }
}
