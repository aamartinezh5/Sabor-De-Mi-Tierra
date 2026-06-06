import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RecipesService } from '../../services/recipes.service';
import { Recipe, REGIONES } from '../../models/recipe.model';

@Component({
  selector: 'app-region',
  templateUrl: './region.page.html',
  styleUrls: ['./region.page.scss'],
  standalone: false,
})
export class RegionPage implements OnInit {
  regionActiva = 'Todas';
  recetas: Recipe[] = [];
  regiones = REGIONES;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private svc: RecipesService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.regionActiva = params['nombre'] || 'Todas';
      this.recetas = this.svc.getByRegion(this.regionActiva);
    });
  }

  cambiarRegion(region: string) {
    this.regionActiva = region;
    this.recetas = this.svc.getByRegion(region);
  }

  irAReceta(id: number) {
    this.router.navigate(['/recipe', id]);
  }
}