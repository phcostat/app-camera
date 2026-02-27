import { Component } from '@angular/core';
import { Usuario } from 'src/app/model/usuario';
import { UsuarioService } from 'src/app/services/usuario';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-meus-dados',
  templateUrl: './meus-dados.page.html',
  styleUrls: ['./meus-dados.page.scss'],
  standalone: false
})
export class MeusDadosPage {
  usuario: Usuario = new Usuario();
  loading = false;

  constructor(private usuarioService: UsuarioService, private toast: ToastController) {}

  ionViewWillEnter() {
    this.usuario = this.usuarioService.carregar();
    this.atualizar();
  }

  atualizar() {
    this.loading = true;
    this.usuarioService.obterAtual().subscribe({
      next: (u) => {
        this.usuario = u;
        this.usuarioService.registrar(u); // atualiza localStorage
        this.loading = false;
      },
      error: async () => {
        this.loading = false;
        const t = await this.toast.create({ message: 'Erro ao atualizar dados', duration: 1200 });
        t.present();
      }
    });
  }
}
