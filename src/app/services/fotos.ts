import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { Foto } from '../model/foto';

@Injectable({
  providedIn: 'root'
})
export class FotosService {
  private url = environment.apiBaseUrl;

  constructor(private http: HttpClient) { }

  uploadImagem(dataUrl: string): Observable<{ urlImagem: string }> {
    const headers = this.getHeaders();
    return this.http.post<{ urlImagem: string }>(`${this.url}/upload`, { imagem: dataUrl }, { headers });
  }

  criarFoto(foto: Foto): Observable<Foto> {
    const headers = this.getHeaders();
    return this.http.post<Foto>(`${this.url}/fotos`, foto, { headers });
  }

  minhasFotos(): Observable<Foto[]> {
    const headers = this.getHeaders();
    return this.http.get<Foto[]>(`${this.url}/fotos`, { headers });
  }

  excluirFoto(id: string | number): Observable<any> {
    const headers = this.getHeaders();
    return this.http.delete(`${this.url}/fotos/${id}`, { headers });
  }

  fotosPublicas(): Observable<Foto[]> {
    const headers = this.getHeaders();
    return this.http.get<Foto[]>(`${this.url}/fotos?publica=1`, { headers });
  }


  private getHeaders(): HttpHeaders {
    const raw = localStorage.getItem('usuarioAutenticado');
    const usuario = raw ? JSON.parse(raw) : null;
    return new HttpHeaders({
      Authorization: usuario?.chave || ''
    });
  }
}
