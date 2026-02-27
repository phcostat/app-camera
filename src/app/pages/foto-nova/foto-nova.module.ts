import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FotoNovaPageRoutingModule } from './foto-nova-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { FotoNovaPage } from './foto-nova.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FotoNovaPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [FotoNovaPage]
})
export class FotoNovaPageModule {}
