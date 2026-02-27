import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FotoNovaPage } from './foto-nova.page';

const routes: Routes = [
  {
    path: '',
    component: FotoNovaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FotoNovaPageRoutingModule {}
