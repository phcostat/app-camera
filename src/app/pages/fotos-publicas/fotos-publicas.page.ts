import { Component } from '@angular/core';
import { FotosService } from 'src/app/services/fotos';
import { UsuarioService } from 'src/app/services/usuario';

@Component({
  selector: 'app-fotos-publicas',
  templateUrl: './fotos-publicas.page.html',
  styleUrls: ['./fotos-publicas.page.scss'],
  standalone: false
})
export class FotosPublicasPage {
  fotos: any[] = [];

  constructor(
    private fotosService: FotosService,
    private usuarioService: UsuarioService
  ) { }

  ionViewWillEnter() {
    const u = this.usuarioService.carregar();
    if (u && (u.nivel === 'Prata' || u.nivel === 'Ouro')) {
      this.fotosService.fotosPublicas().subscribe({
        next: (f) => this.fotos = f,
        error: (err) => console.error('Erro ao carregar fotos públicas', err)
      });
    } else {
      this.fotos = [];
    }
  }

}
