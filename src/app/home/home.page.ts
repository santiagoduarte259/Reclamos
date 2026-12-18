import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/angular';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-home',
  imports: [RouterLink, IonHeader, IonToolbar, IonTitle, IonContent, IonButton],
  template: `
  <ion-header><ion-toolbar color="primary"><ion-title>Reclamos</ion-title></ion-toolbar></ion-header>
  <ion-content class="ion-padding">
    <h2>¿Qué querés hacer?</h2>
    <ion-button expand="block" size="large" routerLink="/nuevo">Registrar nuevo reclamo</ion-button>
    <ion-button expand="block" size="large" routerLink="/consulta">Consultar reclamos</ion-button>
    <ion-button expand="block" size="large" fill="outline" routerLink="/info">Información de la aplicación</ion-button>
  </ion-content>`,
})
export class HomePage {}



