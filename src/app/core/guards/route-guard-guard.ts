import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthCustomService } from '../auth-custom.service';

export const routeGuardGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthCustomService);
  const router = inject(Router);
  if (authService.isAuthenticated()) {
    // Allow authenticated admins to access protected routes
    return true;
  } else {
    // Redirect unauthenticated users to the login/register page
    return router.createUrlTree(['/']);
  }
};