export class Usuario {
  id: number = 0;
  nome: string = '';
  login: string = '';
  chave: string = ''; // token/chave retornada pela API
  publicacoes: number = 0;
  nivel: 'Bronze' | 'Prata' | 'Ouro' | string = 'Bronze';

  constructor(init?: Partial<Usuario>) {
    Object.assign(this, init);
  }
}
