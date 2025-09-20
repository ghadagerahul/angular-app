import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { FormsModule } from '@angular/forms';
import { importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { provideHttpClient } from '@angular/common/http';

// bootstrapApplication(App, appConfig)
//   .catch((err) => console.error(err));

// bootstrapApplication(App, {
//   providers: [provideRouter(routes)]
// });


bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    provideHttpClient() // ⬅️ ADD THIS
  ]
});