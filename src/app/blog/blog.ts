import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BlogService, Post } from '../core/blog.service';
import { AuthService, User } from '../core/auth.service';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './blog.html'
})
export class BlogComponent implements OnInit {
  me: User | null = null;
  content = '';
  posts: Post[] = [];
  busy = false;
  error = '';

  constructor(private blog: BlogService, private auth: AuthService) {}

  async ngOnInit() {
    this.me = await this.auth.me();
    this.refresh();
  }

  async refresh() {
    this.posts = await this.blog.list(100);
  }

  async submit() {
    this.error = '';
    const text = this.content.trim();
    if (!text) return;
    if (!this.me) { this.error = 'Please log in to post.'; return; }
    this.busy = true;
    try {
      await this.blog.create(text);
      this.content = '';
      await this.refresh();
    } catch (e: any) {
      this.error = e?.message || 'Failed to post';
    } finally {
      this.busy = false;
    }
  }

  isAdmin() { return this.me?.role === 'admin'; }

  async remove(p: Post) {
    if (!this.isAdmin()) return;
    await this.blog.delete(p.id);
    this.posts = this.posts.filter(x => x.id !== p.id);
  }
}