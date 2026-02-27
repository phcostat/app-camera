import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth-guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'inicio',
    loadChildren: () => import('./pages/inicio/inicio.module').then(m => m.InicioPageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./pages/login/login.module').then(m => m.LoginPageModule)
  },
  {
    path: 'menu',
    loadChildren: () => import('./pages/menu/menu.module').then(m => m.MenuPageModule),
    canActivate: [AuthGuard]
  },

  {
    path: 'meus-dados',
    loadChildren: () => import('./pages/meus-dados/meus-dados.module').then(m => m.MeusDadosPageModule)
  },
  {
    path: 'minhas-fotos',
    loadChildren: () => import('./pages/minhas-fotos/minhas-fotos.module').then(m => m.MinhasFotosPageModule)
  },
  {
    path: 'foto-nova',
    loadChildren: () => import('./pages/foto-nova/foto-nova.module').then(m => m.FotoNovaPageModule)
  },
  {
    path: 'fotos-publicas',
    loadChildren: () => import('./pages/fotos-publicas/fotos-publicas.module').then(m => m.FotosPublicasPageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
