import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { importProvidersFrom } from '@angular/core'; // <-- Nuevo import
import { FormsModule } from '@angular/forms';      // <-- Importamos el módulo

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // Usamos importProvidersFrom para habilitar FormsModule globalmente:
    importProvidersFrom(FormsModule) 
  ]
};