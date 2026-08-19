import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { AuthUser } from '../models/auth-user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private apiUrl =
    'GET https://fakestoreapi.com/products';

  private readonly usersKey = 'app_registered_users';
  private readonly sessionKey = 'app_current_user';

  loggedIn = signal<boolean>(this.hasActiveSession());

  private hasActiveSession(): boolean {
    return !!localStorage.getItem(this.sessionKey);
  }

  private getRegisteredUsers(): AuthUser[] {
    const raw = localStorage.getItem(this.usersKey);
    return raw ? JSON.parse(raw) : [];
  }

  private saveRegisteredUsers(users: AuthUser[]): void {
    localStorage.setItem(this.usersKey, JSON.stringify(users));
  }

  register(user: AuthUser): Observable<AuthUser> {

    return this.http.post<AuthUser>(this.apiUrl, user).pipe(

      tap(() => {

        const users = this.getRegisteredUsers();

        const alreadyExists = users.some(
          u => u.userName === user.userName
        );

        if (!alreadyExists) {
          users.push(user);
          this.saveRegisteredUsers(users);
        }

      })

    );

  }

  userNameTaken(userName: string): boolean {
    return this.getRegisteredUsers()
      .some(u => u.userName === userName);
  }

  login(userName: string, password: string): boolean {

    const users = this.getRegisteredUsers();

    const match = users.find(
      u => u.userName === userName && u.password === password
    );

    if (match) {
      localStorage.setItem(this.sessionKey, userName);
      this.loggedIn.set(true);
      return true;
    }

    return false;

  }

  logout(): void {
    localStorage.removeItem(this.sessionKey);
    this.loggedIn.set(false);
  }

  isLoggedIn(): boolean {
    return this.loggedIn();
  }

  getCurrentUserName(): string | null {
    return localStorage.getItem(this.sessionKey);
  }

}
