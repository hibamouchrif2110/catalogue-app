import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from '../../auth';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="admin-layout">

      <aside class="admin-sidebar">
        <h2>🏠 Administration</h2>

        <nav>
          <a
            routerLink="/admin"
            routerLinkActive="actif"
            [routerLinkActiveOptions]="{ exact: true }"
          >
            🏠 Dashboard
          </a>

          <a routerLink="/admin/users" routerLinkActive="actif">
            🏠 Utilisateurs
          </a>

          <a routerLink="/admin/produits" routerLinkActive="actif">
            🏠 Produits
          </a>
        </nav>

        <p>
          Connecté : {{ authService.getUtilisateur() }}
        </p>
      </aside>

      <main class="admin-content">
        <!-- Les composants enfants s'affichent ici -->
        <router-outlet></router-outlet> <!-- ela hsab elysh cliquina mn dkshe li lfo9 katdina lih-->
      </main>

    </div>
  `
})
export class Admin {
  constructor(public authService: Auth) {}
}