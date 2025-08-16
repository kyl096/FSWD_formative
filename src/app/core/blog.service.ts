import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export type Post = {
  id: number;
  content: string;
  created_at: string;
  author_id: number;
  author_name: string;
};

@Injectable({ providedIn: 'root' })
export class BlogService {
  private API = '/api';

  constructor(private http: HttpClient) {}

  list(limit = 100): Promise<Post[]> {
    return firstValueFrom(this.http.get<Post[]>(`${this.API}/posts_list.php?limit=${limit}`));
  }

  create(content: string): Promise<Post> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    });
    const body = new URLSearchParams({ content }).toString();
    return firstValueFrom(this.http.post<Post>(`${this.API}/posts_create.php`, body, { headers }));
  }

  delete(id: number): Promise<string> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    });
    return firstValueFrom(this.http.delete(`${this.API}/posts_delete.php?id=${id}`, { headers, responseType: 'text' }));
  }
}