import { Component } from '@angular/core';

@Component({
  selector: 'app-page-introuvable',
  imports: [],
  templateUrl: './page-introuvable.html',
  styleUrl: './page-introuvable.css',
  standalone:true,
  template: `
    <h1>🏠 404 — Page introuvable</h1>
    <p>L'URL demandée n'existe pas.</p>
    <a routerLink="/accueil">Retour à l'accueil</a>
    `
})
export class PageIntrouvable {}
