import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonButton, IonItem, IonInput, IonSelect, IonSelectOption, IonTextarea, AlertController } from '@ionic/angular';
import { ApiService } from '../../services/api.service';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-nuevo',
  imports: [ReactiveFormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonButton, IonItem, IonInput, IonSelect, IonSelectOption, IonTextarea],
  template: `
  <ion-header><ion-toolbar color="primary">
    <ion-buttons slot="start"><ion-back-button defaultHref="/home"></ion-back-button></ion-buttons>
    <ion-title>Nuevo reclamo</ion-title>
  </ion-toolbar></ion-header>
  <ion-content class="ion-padding">
    <form [formGroup]="form" (ngSubmit)="enviar()">
      <ion-item><ion-input formControlName="nombreSolicitante" label="Nombre del solicitante" labelPlacement="stacked"></ion-input></ion-item>
      <ion-item><ion-input formControlName="documento" label="Documento" labelPlacement="stacked"></ion-input></ion-item>
      <ion-item><ion-input formControlName="asunto" label="Asunto" labelPlacement="stacked"></ion-input></ion-item>
      <ion-item>
        <ion-select formControlName="categoriaId" label="Categoría" labelPlacement="stacked" placeholder="Seleccione">
          @for (c of categorias; track c.categoriaId ?? c.CategoriaID) {
         <ion-select-option [value]="c.categoriaId ?? c.CategoriaID">{{ c.nombre ?? c.Nombre }}</ion-select-option>
         }
        </ion-select>
      </ion-item>
      <ion-item><ion-textarea formControlName="descripcion" label="Descripción" labelPlacement="stacked" [rows]="4"></ion-textarea></ion-item>
      @if (intento && form.invalid) { <p class="ion-padding-start" style="color:red">Completá todos los campos obligatorios.</p> }
      <ion-button type="submit" expand="block" class="ion-margin-top" [disabled]="enviando">Registrar reclamo</ion-button>
    </form>
  </ion-content>`,
})
export class NuevoPage {
  private api = inject(ApiService);
  private alerta = inject(AlertController);
  private cdr = inject(ChangeDetectorRef);
  private req = [Validators.required, Validators.pattern(/.*\S.*/)];
  categorias: any[] = [];
  enviando = false;
  intento = false;
  form = inject(FormBuilder).nonNullable.group({
    nombreSolicitante: ['', this.req],
    documento: ['', this.req],
    asunto: ['', this.req],
    categoriaId: ['', Validators.required],
    descripcion: ['', this.req],
  });

  ngOnInit() {
    this.api.categorias().subscribe({
      next: c => { this.categorias = c; this.cdr.markForCheck(); },
      error: () => this.avisar('Error', 'No se pudieron cargar las categorías.'),
    });
  }
  enviar() {
    this.intento = true;
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.enviando = true;
    const v = this.form.getRawValue();
    this.api.crear({ ...v, categoriaId: Number(v.categoriaId) }).subscribe({
      next: r => {
        this.enviando = false; this.intento = false; this.form.reset();
        this.cdr.markForCheck();
        this.avisar('Listo', r.message ?? 'Reclamo registrado correctamente.');
      },
      error: err => {
        this.enviando = false; this.cdr.markForCheck();
        this.avisar('No se pudo registrar', err.error?.message || JSON.stringify(err.error) || err.message);
      },
    });
  }
  async avisar(header: string, message: string) {
    (await this.alerta.create({ header, message, buttons: ['OK'] })).present();
  }
}
