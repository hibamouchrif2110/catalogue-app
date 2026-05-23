import { Routes } from '@angular/router';
import { Accueil } from './pages/accueil/accueil';
import { ProduitsComponent } from './pages/produits/produits';
import { DetailProduit } from './pages/detail-produit/detail-produit';
import { Contact } from './pages/contact/contact';
import { Login } from './pages/login/login';
import { Admin } from './pages/admin/admin';
import { PageIntrouvable } from './pages/page-introuvable/page-introuvable';
import { authGuard } from './auth-guard';
import { AdminDashboard } from './pages/admin/admin-dashboard/admin-dashboard';
import { AdminUsers } from './pages/admin/admin-users/admin-users';
import { AdminProduits } from './pages/admin/admin-produits/admin-produits';

export const routes: Routes = [
    {path:'',redirectTo:'accueil',pathMatch:'full'},// quand on tappe  http://localhost:4200/ angular voit que le chemin est vide donc redirige vers la page d'acceuil / et full le chemin doit etre exactement vide 
    {path:'accueil',component:Accueil}, 
    { path: 'produits', component: ProduitsComponent},
    { path: 'contact', component: Contact },
    { path: 'login', component: Login },
    { path: 'produits/:id', component: DetailProduit },
    { path: 'admin', component: Admin,
        canActivate: [authGuard], // route admin proteger ; authgard cad si luser est connecter acces autorise snn non=> canActivate est ce que luser a le droit d'acceder a cette page
        children:[
        { path: '', component: AdminDashboard }, // /admin
        { path: 'users', component: AdminUsers }, // /admin/users
        { path: 'produits', component: AdminProduits }, // /admin/produits
]
        
    },
     // Wildcard — TOUJOURS EN DERNIER !
    { path: '**', component: PageIntrouvable },   
];
