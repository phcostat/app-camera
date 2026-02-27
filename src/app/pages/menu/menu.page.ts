import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';
import { UsuarioService } from 'src/app/services/usuario';
import { Usuario } from 'src/app/model/usuario';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  standalone: false
})
export class MenuPage {

  menu: any[] = [];
  usuario: Usuario = new Usuario();

  constructor(private navCtrl: NavController, private usuarioService: UsuarioService) {
    this.prepareMenu();
  }

  prepareMenu() {
    this.usuario = this.usuarioService.carregar();
    // menu base
    this.menu = [
      { titulo: 'Meus Dados', rota: '/meus-dados', icone: 'person', cor: 'primary' },
      { titulo: 'Minhas Fotos', rota: '/minhas-fotos', icone: 'images', cor: 'primary' },
      // 'Fotos Públicas' só para Prata/Ouro
    ];

    if (this.usuario && (this.usuario.nivel === 'Prata' || this.usuario.nivel === 'Ouro')) {
      this.menu.push({ titulo: 'Fotos Públicas', rota: '/fotos-publicas', icone: 'globe', cor: 'primary' });
    }

    // Sair por último
    this.menu.push({ titulo: 'Sair', rota: '/login', icone: 'exit', cor: 'danger' });
  }

  navegar(item: any) {
    if (item.titulo === 'Sair') {
      localStorage.clear();
      this.navCtrl.navigateRoot(item.rota);
    } else {
      this.navCtrl.navigateForward(item.rota);
    }
  }
}
