import { HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { catchError, switchMap, throwError } from 'rxjs';
import { inject } from '@angular/core';
import { AuthCustomService } from '../auth-custom.service';
import { environment } from '../../../environments/environment.development';

// Attaches the access token to the request
function withToken(req: HttpRequest<unknown>, token: string | null): HttpRequest<unknown> {
  return token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;
}

// Authentication routes that should not trigger a refresh
function isAuthPath(url: string): boolean {
  const authPaths = ['/auth/login', '/auth/register', '/auth/refresh', '/auth/logout'];
  return authPaths.some(path => url.startsWith(`${environment.apiUri}${path}`));
}

export const AuthInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthCustomService);
  const apiUri = environment.apiUri;

  // We don't want to attach our token to a request to any other server
  const isApiRequest = req.url.startsWith(`${apiUri}/`);
  if (!isApiRequest) {
    return next(req);
  }

  return next(withToken(req, authService.token)).pipe(
    catchError(err => {
      console.log('Request failed ' + err.status);

      // Handle missing or invalid JWT (401)
      if (err.status === 401 && !isAuthPath(req.url)) {
        return authService.refresh().pipe(
          catchError(() => {
            // Refresh token is invalid or expired
            authService.logout();
            return throwError(() => err);
          }),
          // Retry the original request with the new access token
          switchMap(newToken => next(withToken(req, newToken)))
        );
      }
      return throwError(() => err);
    })
  );
};