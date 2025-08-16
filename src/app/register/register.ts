import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html'
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';
  role: 'user' | 'admin' = 'user';
  message = '';

  constructor(private auth: AuthService, private router: Router) {}

  async onSubmit() {
    this.message = '';
    try {
      await this.auth.register(this.name, this.email, this.password, this.role);
      this.message = 'Registered! You can now log in.';
      setTimeout(() => this.router.navigate(['/login']), 800);
    } catch (e: any) {
      this.message = e?.message || 'Registration failed';
    }
  }
}