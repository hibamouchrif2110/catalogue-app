import { Component } from '@angular/core';
import { ActivatedRoute,RouterLink } from '@angular/router';
import { CommonModule,CurrencyPipe } from '@angular/common';
import { ProduitService,Produit } from '../../produit';
@Component({
  selector: 'app-detail-produit',
  imports: [RouterLink, CommonModule, CurrencyPipe],
  templateUrl: './detail-produit.html',
  styleUrl: './detail-produit.css',
})
export class DetailProduit {
  id: string = '';
  produit: Produit | undefined;
  constructor(
    private route: ActivatedRoute, // permet de lire de l'url
    private produitService: ProduitService // Accès aux données
  ) {}
  ngOnInit(): void {
    // Lire le paramètre ':id' de l'URL courante
    this.id = this.route.snapshot.params['id'];
    // +this.id convertit la chaîne '5' en nombre 5
    this.produit = this.produitService.getById(+this.id);// +this transforme un string en number
    console.log('Produit demandé :', this.id, '→', this.produit?.nom);
  }
}
