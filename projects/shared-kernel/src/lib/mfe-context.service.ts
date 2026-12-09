import { Injectable, signal, computed } from '@angular/core';

export interface UserSession {
  userId: string;
  email: string;
  role: 'ADMIN' | 'MANAGER' | 'VIEWER';
  token: string;
}

@Injectable({ providedIn: 'root' })
export class MfeContextService {
  private readonly _session = signal<UserSession | null>({
    userId: 'usr-101',
    email: 'manish@enterprise.io',
    role: 'ADMIN',
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mock-token',
  });

  readonly session = this._session.asReadonly();
  readonly isAuthenticated = computed(() => this._session() !== null);

  setSession(session: UserSession | null): void {
    this._session.set(session);
  }
}
