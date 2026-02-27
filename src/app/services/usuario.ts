import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from '../model/usuario';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private url = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  // autenticar (NÃO precisa de Authorization)
  autenticar(login: string, senha: string): Observable<Usuario> {
    return this.http.post<Usuario>(`${this.url}/usuarios/autenticar`, { login, senha });
  }

  registrar(usuario: Usuario) {
    localStorage.setItem('usuarioAutenticado', JSON.stringify(usuario));
  }

  carregar(): Usuario {
    const s = localStorage.getItem('usuarioAutenticado');
    return s ? JSON.parse(s) as Usuario : new Usuario();
  }

  encerrar() {
    localStorage.removeItem('usuarioAutenticado');
  }

  // listar usuários (requer Authorization)
  listar(): Observable<any> {
    const headers = this.getHeaders();
    return this.http.get(`${this.url}/usuarios`, { headers });
  }

  // obter dados atualizados do usuário logado
  obterAtual(): Observable<Usuario> {
    const headers = this.getHeaders();
    return this.http.get<Usuario>(`${this.url}/usuarios`, { headers });
  }

  // método auxiliar: recupera a chave salva
  private getHeaders(): HttpHeaders {
    const raw = localStorage.getItem('usuarioAutenticado');
    const usuario: Usuario = raw ? JSON.parse(raw) : new Usuario();
    return new HttpHeaders({
      Authorization: usuario?.chave || ''
    });
  }
}
