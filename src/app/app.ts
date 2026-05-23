import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/navbar/navbar';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navbar],
 
  styleUrl: './app.css',
  template:`<app-navbar></app-navbar>
  <main class="=contenu-principal">
    <router-outlet></router-outlet>
  </main>
  `
})
export class App {
  protected readonly title = signal('catalogue-app');
}
