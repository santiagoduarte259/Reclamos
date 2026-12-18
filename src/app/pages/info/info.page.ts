import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton } from '@ionic/angular';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-info',
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton],
  template: `
  <ion-header><ion-toolbar color="primary">
    <ion-buttons slot="start"><ion-back-button defaultHref="/home"></ion-back-button></ion-buttons>
    <ion-title>Información</ion-title>
  </ion-toolbar></ion-header>
  <ion-content class="ion-padding">
    <h2>App de Reclamos</h2>
    <p>Permite registrar reclamos y consultar su estado. Desarrollada con Ionic y Angular, consumiendo servicios REST.</p>
    <p><b>Versión:</b> 1.0.0</p>
    <p><b>Autor:</b> Santiago Duarte</p>
  </ion-content>`,
})
export class InfoPage {}
