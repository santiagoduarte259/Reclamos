import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonSpinner } from '@ionic/angular';
import { ApiService } from '../../services/api.service';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-consulta',
  imports: [DatePipe, RouterLink, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonSpinner],
  template: `
  <ion-header><ion-toolbar color="primary">
    <ion-buttons slot="start"><ion-back-button defaultHref="/home"></ion-back-button></ion-buttons>
    <ion-title>Reclamos</ion-title>
  </ion-toolbar></ion-header>
  <ion-content>
    @if (cargando) { <ion-spinner></ion-spinner> }
    @if (error) { <p class="ion-padding">{{ error }}</p> }
    @if (!cargando && !error && !lista.length) { <p class="ion-padding">No hay reclamos registrados.</p> }
    @for (r of lista; track r.reclamoId) {
      <ion-card button [routerLink]="['/detalle', r.reclamoId]">
        <ion-card-header>
          <ion-card-subtitle>{{ r.numeroReclamo }}</ion-card-subtitle>
          <ion-card-title>{{ r.asunto }}</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          Solicitante: {{ r.nombreSolicitante }}<br>
          Categoría: {{ r.categoria }}<br>
          Estado: {{ r.estado }}<br>
          Registrado: {{ r.fechaRegistro | date:'dd/MM/yyyy HH:mm' }}
        </ion-card-content>
      </ion-card>
    }
  </ion-content>`,
})
export class ConsultaPage {
  private api = inject(ApiService);
  private cdr = inject(ChangeDetectorRef);
  lista: any[] = [];
  cargando = false;
  error = '';

  ngOnInit() {
    this.cargando = true; this.error = '';
    this.api.reclamos().subscribe({
      next: l => { this.lista = l; this.cargando = false; this.cdr.markForCheck(); },
      error: () => { this.error = 'No se pudieron cargar los reclamos.'; this.cargando = false; this.cdr.markForCheck(); },
    });
  }
}
