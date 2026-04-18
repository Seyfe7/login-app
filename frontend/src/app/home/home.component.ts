import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatButtonModule],
  template: `
    <div style="text-align:center; margin-top: 3rem;">
      <h1>Welcome to your Home Page!</h1>
      <p>You are logged in.</p>
      <button mat-raised-button color="warn" (click)="logout()">Logout</button>
    </div>
  `
})
export class HomeComponent {
  constructor(private auth: AuthService, private router: Router) {
    if (!this.auth.isLoggedIn()) this.router.navigate(['/login']);
  }
  logout() { this.auth.logout(); }
}