import { beforeEach, describe, expect, it } from 'vitest';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    service = new AuthService();
  });

  it('stores the signed-in username and marks the user as logged in', () => {
    service.signIn('Alice');

    expect(service.isLoggedIn()).toBe(true);
    expect(service.username()).toBe('Alice');
  });

  it('clears the auth state when the user logs out', () => {
    service.signIn('Bob');
    service.logout();

    expect(service.isLoggedIn()).toBe(false);
    expect(service.username()).toBeNull();
  });
});
