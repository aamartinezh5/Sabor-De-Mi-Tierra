import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    loadChildren: () => import('./pages/home/home.module')
      .then(m => m.HomePageModule)
  },
  {
    path: 'region/:nombre',
    loadChildren: () => import('./pages/region/region.module')
      .then(m => m.RegionPageModule)
  },
  {
    path: 'recipe/:id',
    loadChildren: () => import('./pages/recipe-detail/recipe-detail.module')
      .then(m => m.RecipeDetailPageModule)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}