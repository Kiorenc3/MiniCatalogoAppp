// src/main.ts

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
// 💡 DEBE SER: AppComponent
import { AppComponent } from './app/app'; 

// 💡 DEBE SER: AppComponent
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));