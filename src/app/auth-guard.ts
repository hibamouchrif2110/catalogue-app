import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router'; // canactivate:Ta fonction est comme un agent de sécurité avec badge → le videur l'écoute et l'exécute il retourne soit vrai soit faux 
import { Auth} from './auth';

// CanActivateFn : type de fonction Guard — recommandé en Angular 21
export const authGuard: CanActivateFn = (route, state) => {

  // inject() permet d'utiliser des services hors d'une classe
  const authService = inject(Auth);
  const router = inject(Router);

  if (authService.estConnecte()) {
    return true; // ✅ Accès autorisé
  }

  // ❌ Non connecté : rediriger vers /login
  console.log('Guard : accès refusé — redirection vers /login');

  return router.createUrlTree(['/login']);
};