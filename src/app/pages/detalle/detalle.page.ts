import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton } from '@ionic/angular';
import { ApiService } from '../../services/api.service';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-detalle',
  imports: [DatePipe, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton],
  template: `
  <ion-header><ion-toolbar color="primary">
    <ion-buttons slot="start"><ion-back-button defaultHref="/consulta"></ion-back-button></ion-buttons>
    <ion-title>Detalle del reclamo</ion-title>
  </ion-toolbar></ion-header>
  <ion-content class="ion-padding">
    @if (error) { <p>{{ error }}</p> }
    @if (r) {
      <h2>{{ r.numeroReclamo }}</h2>
      <p><b>Solicitante:</b> {{ r.nombreSolicitante }}</p>
      <p><b>Documento:</b> {{ r.documento }}</p>
      <p><b>Asunto:</b> {{ r.asunto }}</p>
      <p><b>Categoría:</b> {{ r.categoria }}</p>
      <p><b>Descripción:</b> {{ r.descripcion }}</p>
      <p><b>Estado:</b> {{ r.estado }}</p>
      <p><b>Registrado:</b> {{ r.fechaRegistro | date:'dd/MM/yyyy HH:mm' }}</p>
    }
  </ion-content>`,
})
export class DetallePage {
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);
  r: any;
  error = '';

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.api.reclamo(id).subscribe({
      next: r => this.mostrar(r),
      // si el detalle falla, se busca el reclamo en el listado
      error: () => this.api.reclamos().subscribe({
        next: l => { const r = l.find((x: any) => String(x.reclamoId) === id); r ? this.mostrar(r) : this.fallar(); },
        error: () => this.fallar(),
      }),
    });
  }
  private mostrar(r: any) { this.r = r; this.error = ''; this.cdr.markForCheck(); }
  private fallar() { this.error = 'No se pudo cargar el reclamo.'; this.cdr.markForCheck(); }
}
