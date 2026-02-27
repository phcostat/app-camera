import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FotosPublicasPage } from './fotos-publicas.page';

const routes: Routes = [
  {
    path: '',
    component: FotosPublicasPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FotosPublicasPageRoutingModule {}
