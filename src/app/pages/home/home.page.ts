import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RecipesService } from '../../services/recipes.service';
import { Recipe, REGIONES } from '../../models/recipe.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  regiones = REGIONES.filter(r => r !== 'Todas');
  destacadas: Recipe[] = [];
  busqueda = '';
  resultados: Recipe[] = [];
  buscando = false;

  constructor(private svc: RecipesService, private router: Router) {}

  ngOnInit() {
    const todas = this.svc.getAll();
    this.destacadas = todas.sort(() => 0.5 - Math.random()).slice(0, 4);
  }

  irARegion(region: string) {
    this.router.navigate(['/region', region]);
  }

  buscar() {
    if (this.busqueda.trim().length > 1) {
      this.buscando = true;
      this.resultados = this.svc.search(this.busqueda);
    } else {
      this.buscando = false;
      this.resultados = [];
    }
  }

  irAReceta(id: number) {
    this.router.navigate(['/recipe', id]);
  }
}