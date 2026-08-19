import { Component, inject } from '@angular/core';
import {Router,RouterOutlet,RouterLink,RouterLinkActive} from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private authService = inject(AuthService);
  private router = inject(Router);
  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }
  currentUser(): string | null {
    return this.authService.getCurrentUserName();
  }
  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

}
