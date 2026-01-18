import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private readonly TOKEN_KEY = 'token';

  constructor(private storage: StorageService) {}

  login(token: string): void {
    this.storage.set(this.TOKEN_KEY, token);
  }

  logout(): void {
    this.storage.remove(this.TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.storage.get(this.TOKEN_KEY);
  }
}
