import { Component, OnInit } from '@angular/core';
import { ArquivoService } from 'src/app/services/arquivo.service';
import { ActionSheetController } from '@ionic/angular';
import { Arquivo } from 'src/app/model/arquivo';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: false
})
export class InicioPage implements OnInit {

    public arquivos: Arquivo[];

  constructor(public arquivoService: ArquivoService, public actionSheetController: ActionSheetController){ 
    this.arquivos = [];
  }

  ngOnInit() {
    this.arquivos = this.arquivoService.carregarGaleria();
  }

  async registrarFoto(){
    await this.arquivoService.capturar();
    this.arquivos = this.arquivoService.carregarGaleria();
  }


  async apagarFoto(id: number){
    const actionSheet = await this.actionSheetController.create({
      header: 'Fotos',
      buttons: [{
        text: 'Excluir',
        icon: 'trash',
        handler: ()=>{
          this.arquivoService.excluir(id);
          this.arquivos = this.arquivoService.carregarGaleria();
        }
      },{
        text: 'Cancelar',
        icon: 'close',
      }]
    });
    await actionSheet.present();    
  }  
}
