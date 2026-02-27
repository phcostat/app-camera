import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Preferences } from '@capacitor/preferences';
import { environment } from 'src/environments/environment';
import { BehaviorSubject, tap } from 'rxjs';

export interface Usuario {
  id: number;
  nome: string;
  login: string;
  chave: string;
  publicacoes: number;
  nivel: 'Bronze' | 'Prata' | 'Ouro';
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _usuario$ = new BehaviorSubject<Usuario | null>(null);
  usuario$ = this._usuario$.asObservable();

  get usuario(): Usuario | null { return this._usuario$.value; }

  constructor(private http: HttpClient) {}

  async loadFromStorage() {
    const { value } = await Preferences.get({ key: 'usuario' });
    if (value) this._usuario$.next(JSON.parse(value));
  }

  login(login: string, senha: string) {
    return this.http.post<Usuario>(`${environment.apiBaseUrl}/usuarios/autenticar`, { login, senha })
      .pipe(tap(async (u) => {
        // guarda usuário + chave
        await Preferences.set({ key: 'usuario', value: JSON.stringify(u) });
        this._usuario$.next(u);
      }));
  }

  refreshMe() {
    return this.http.get<Usuario>(`${environment.apiBaseUrl}/usuarios`)
      .pipe(tap(async (u) => {
        await Preferences.set({ key: 'usuario', value: JSON.stringify(u) });
        this._usuario$.next(u);
      }));
  }

  async logout() {
    await Preferences.remove({ key: 'usuario' });
    this._usuario$.next(null);
  }

  get authorization(): string | null {
    return this._usuario$.value?.chave ?? null; // header "Authorization: {chave}"
  }
}
