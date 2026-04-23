import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router'; 
import { GuardService } from '../../service/guard/guard.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink], 
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  private readonly router = inject(Router);
  private readonly guardService = inject(GuardService);

  showAdminView = false;
  username = '';
  password = '';

  toggleView(isAdmin: boolean) {
    this.showAdminView = isAdmin;
  }

  // This is the function the Guest button calls
  navigateToGuest() {
    console.log('Navigating to Guest folder...');
    this.router.navigate(['/guest']);
  }

  onLogin() {
    const success = this.guardService.login(this.username, this.password);
    if (success) {
      this.router.navigate(['/dashboard']);
    } else {
      alert('Invalid credentials.');
    }
  }
}