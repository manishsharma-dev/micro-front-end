import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MfeContextService } from 'shared-kernel';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly ctx = inject(MfeContextService);

  toggleAuth(): void {
    if (this.ctx.isAuthenticated()) {
      this.ctx.setSession(null);
    } else {
      this.ctx.setSession({
        userId: 'usr-101',
        email: 'manish@enterprise.io',
        role: 'ADMIN',
        token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mock-token',
      });
    }
  }
}
