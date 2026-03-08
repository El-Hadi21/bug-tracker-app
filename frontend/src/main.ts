import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // 1. On importe AppComponent

// 2. On donne AppComponent à la fonction de démarrage
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
