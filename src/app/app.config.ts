import { ApplicationConfig, provideAppInitializer, provideBrowserGlobalErrorListeners, inject } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { withComponentInputBinding, provideRouter } from '@angular/router';
import { errorInterceptor } from './core/interceptors/error.interceptors';
import { AuthInterceptor } from './core/interceptors/auth.interceptor';
import { AuthCustomService } from './core/auth-custom.service';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([errorInterceptor, AuthInterceptor])),
    provideAppInitializer(() => {
      const auth = inject(AuthCustomService);
      return auth.refresh().pipe(catchError(() => of(null)));
      // This ensures that the application waits for the token refresh to complete before initializing.
    }),
  ]
};
