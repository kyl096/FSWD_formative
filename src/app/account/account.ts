import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService, User } from '../core/auth.service';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './account.html'
})
export class AccountComponent implements OnInit {
  me: User | null = null;

  constructor(private auth: AuthService) {}

  async ngOnInit() {
    this.me = await this.auth.me();
  }

  logout() {
    this.auth.logout();
  }
}
