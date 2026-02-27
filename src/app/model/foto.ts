export class Foto {
  id?: number;
  descricao: string = '';
  latitude: number = 0;
  longitude: number = 0;
  urlImagem: string = '';
  publica: 0 | 1 = 0; // 0 = privada, 1 = pública

  constructor(init?: Partial<Foto>) {
    Object.assign(this, init);
  }
}
