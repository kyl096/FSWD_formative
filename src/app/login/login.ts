import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html'
})
export class LoginComponent {
  email = '';
  password = '';
  message = '';

  constructor(private auth: AuthService, private router: Router) {}

  async onSubmit() {
    this.message = '';
    try {
      await this.auth.login(this.email, this.password);
      this.message = 'Login successful';
      setTimeout(() => this.router.navigate(['/account']), 600);
    } catch (e: any) {
      this.message = e?.message || 'Login failed';
    }
  }
}
