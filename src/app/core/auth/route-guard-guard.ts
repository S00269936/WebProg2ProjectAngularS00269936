import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { AuthCustomService } from '../auth-custom.service';
import { Router } from '@angular/router';

export const routeGuardGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthCustomService);
  const router = inject(Router);
  if (!authService.isAuthenticated()) {
    // Redirect to login page or show an error message
    return true;
  } else{
    return router.createUrlTree(['/']); //redirects to login page (set to /)
  }
};
