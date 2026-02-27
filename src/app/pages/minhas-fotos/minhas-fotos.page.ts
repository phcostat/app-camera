import { Component } from '@angular/core';
import { FotosService } from 'src/app/services/fotos';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-minhas-fotos',
  templateUrl: './minhas-fotos.page.html',
  styleUrls: ['./minhas-fotos.page.scss'],
  standalone: false
})
export class MinhasFotosPage {
  fotos: any[] = [];
  loading = false;

  constructor(private fotosService: FotosService, private alertCtrl: AlertController) {}

  ionViewWillEnter() {
    this.carregar();
  }

  carregar(event?: any) {
    this.loading = true;
    this.fotosService.minhasFotos().subscribe({
      next: (f: any[]) => {
        this.fotos = f;
        this.loading = false;
        event?.target?.complete();
      },
      error: () => {
        this.loading = false;
        event?.target?.complete();
      }
    });
  }

  async confirmarExcluir(foto: any) {
    const al = await this.alertCtrl.create({
      header: 'Excluir',
      message: 'Deseja excluir esta foto?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Excluir', role: 'destructive', handler: () => this.excluir(foto) }
      ]
    });
    await al.present();
  }

  excluir(foto: any) {
    this.fotosService.excluirFoto(foto.id).subscribe({
      next: () => this.carregar(),
      error: (err) => console.error(err)
    });
  }
}
