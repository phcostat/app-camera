import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FotosPublicasPageRoutingModule } from './fotos-publicas-routing.module';

import { FotosPublicasPage } from './fotos-publicas.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FotosPublicasPageRoutingModule
  ],
  declarations: [FotosPublicasPage]
})
export class FotosPublicasPageModule {}
