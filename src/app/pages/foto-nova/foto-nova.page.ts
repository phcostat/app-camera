import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Geolocation } from '@capacitor/geolocation';
import { FotosService } from 'src/app/services/fotos';
import { Foto } from 'src/app/model/foto';
import { NavController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-foto-nova',
  templateUrl: './foto-nova.page.html',
  styleUrls: ['./foto-nova.page.scss'],
  standalone: false
})
export class FotoNovaPage {
  form: FormGroup;
  dataUrl: string | null = null;
  sending = false;

  constructor(
    private fb: FormBuilder,
    private fotosService: FotosService,
    private navCtrl: NavController,
    private toast: ToastController
  ) {
    this.form = this.fb.group({
      descricao: ['', Validators.required],
      publica: [false]
    });
  }

  async escolher(origem: 'camera' | 'galeria') {
    try {
      const source = origem === 'camera' ? CameraSource.Camera : CameraSource.Photos;
      const photo = await Camera.getPhoto({
        quality: 80,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source
      });
      this.dataUrl = photo.dataUrl || null;
    } catch (err) {
      console.error('Erro ao capturar foto', err);
    }
  }

  async enviar() {
    if (!this.dataUrl || this.form.invalid) {
      const t = await this.toast.create({ message: 'Preencha a descrição e selecione uma foto', duration: 1500 });
      t.present();
      return;
    }

    this.sending = true;

    try {
      // pega localização
      const pos = await Geolocation.getCurrentPosition({ enableHighAccuracy: true, timeout: 10000 });

      // upload imagem
      this.fotosService.uploadImagem(this.dataUrl).subscribe({
        next: (resp) => {
          const urlImagem = resp.urlImagem;
          const publica: 0 | 1 = this.form.value.publica ? 1 : 0;
          const foto: Foto = {
            descricao: this.form.value.descricao,
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            urlImagem,
            publica
          };

          this.fotosService.criarFoto(foto).subscribe({
            next: async () => {
              const t = await this.toast.create({ message: 'Foto enviada com sucesso', duration: 1400 });
              t.present();
              this.navCtrl.navigateBack('/minhas-fotos');
            },
            error: async () => {
              const t = await this.toast.create({ message: 'Erro ao criar foto', duration: 1400 });
              t.present();
            }
          });
        },
        error: async () => {
          const t = await this.toast.create({ message: 'Erro no upload da imagem', duration: 1400 });
          t.present();
        }
      });
    } catch (err) {
      console.error(err);
      const t = await this.toast.create({ message: 'Erro ao obter localização', duration: 1400 });
      t.present();
    } finally {
      this.sending = false;
    }
  }
}
