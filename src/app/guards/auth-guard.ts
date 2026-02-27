import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { UsuarioService } from '../services/usuario';
import { Usuario } from '../model/usuario';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private usuarioService: UsuarioService, private router: Router) {}

  canActivate(): boolean {
    const usuario: Usuario = this.usuarioService.carregar();
    if (usuario && usuario.chave) {
      return true;
    } else {
      this.router.navigate(['/login']);
      return false;
    }
  }
}
