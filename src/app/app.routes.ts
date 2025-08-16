import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { RegisterComponent } from './register/register';
import { LoginComponent } from './login/login';
import { AccountComponent } from './account/account';
import { BlogComponent } from './blog/blog';     // <-- add this
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Home' },
  { path: 'register', component: RegisterComponent, title: 'Register' },
  { path: 'login', component: LoginComponent, title: 'Login' },
  { path: 'account', component: AccountComponent, canActivate: [authGuard], title: 'Account' },
  { path: 'blog', component: BlogComponent, title: 'Blog' },  // <-- add this
  { path: '**', redirectTo: '' }
];
