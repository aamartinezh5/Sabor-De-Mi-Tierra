
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RecipesService } from '../../services/recipes.service';
import { Recipe } from '../../models/recipe.model';

@Component({
  selector: 'app-recipe-detail',
  templateUrl: './recipe-detail.page.html',
  styleUrls: ['./recipe-detail.page.scss'],
  standalone: false,
})
export class RecipeDetailPage implements OnInit {
  receta: Recipe | undefined;

  constructor(
    private route: ActivatedRoute,
    private svc: RecipesService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.receta = this.svc.getById(id);
  }

  abrirYoutube() {
    if (this.receta?.youtubeUrl) {
      window.open(this.receta.youtubeUrl, '_blank');
    }
  }
}