import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { GuestComponent } from './guest/guest.component';
import { GuardsDashboardComponent } from './dashboard/dashboard.component';

export const routes: Routes = [
  // default route → login
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // login page
  { path: 'login', component: LoginComponent },

  // guest page
  { path: 'guest', component: GuestComponent },

  // dashboard page
  { path: 'dashboard', component: GuardsDashboardComponent },

  // fallback (invalid URL)
  { path: '**', redirectTo: 'login' }
];