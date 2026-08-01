import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly isAuthenticated = signal(false);
  private readonly currentUsername = signal<string | null>(null);

  signIn(username: string): void {
    this.currentUsername.set(username);
    this.isAuthenticated.set(true);
  }

  logout(): void {
    this.currentUsername.set(null);
    this.isAuthenticated.set(false);
  }

  isLoggedIn(): boolean {
    return this.isAuthenticated();
  }

  username(): string | null {
    return this.currentUsername();
  }
}
