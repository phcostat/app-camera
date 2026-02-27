import { Injectable } from '@angular/core';
import {Camera, CameraResultType, CameraSource} from '@capacitor/camera';
import { Arquivo } from '../model/arquivo';

@Injectable({
  providedIn: 'root'
})

export class ArquivoService {
  
  constructor() {     
  }

  public async capturar(){
    let arquivo = new Arquivo();

    const camera = await Camera.getPhoto({
      resultType: CameraResultType.Base64,
      source: CameraSource.Camera,
      quality: 50
    });
   
    //arquivo.imagem = `data:image/jpeg;base64,${camera.base64String}`;
 
    arquivo.imagem = 'data:image/jpeg;base64,' + camera.base64String;

    
    this.adicionarGaleria(arquivo);
  }

  public excluir(id: number){
    let arquivos = this.carregarGaleria()
    arquivos = arquivos.filter((temp: Arquivo) => temp.id !== id);
    localStorage.setItem('arquivosSalvos', JSON.stringify(arquivos));
  }
  
  private adicionarGaleria(arquivo: Arquivo){
    let arquivos = this.carregarGaleria();
    if (arquivo.id === 0) {
      arquivo.id = (new Date().getTime() / 1000) * Math.random();
      arquivos.push(arquivo);
    } else {
      let posicao = arquivos.findIndex((temp: Arquivo)=> temp.id === arquivo.id);
      arquivos[posicao] = arquivo;
    }
    
    localStorage.setItem('arquivosSalvos', JSON.stringify(arquivos));
  }

  public carregarGaleria(): Arquivo[]{
   let auxiliar = JSON.parse(localStorage.getItem('arquivosSalvos') || '[]');
   return auxiliar;
  }  
}
