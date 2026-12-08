import { Routes } from '@angular/router';
import { BikeList } from './features/bikes/pages/bike-list/bike-list';
import { BikeDetails } from './features/bikes/components/bike-details/bike-details';
import { BikeForm } from './features/bikes/components/bike-form/bike-form';
import { RentalList } from './features/rentals/pages/rental-list/rental-list';
import { RentalDetails } from './features/rentals/components/rental-details/rental-details';
import { RentalForm } from './features/rentals/components/rental-form/rental-form';
import { UserList } from './features/users/pages/user-list/user-list';
import { UserForm } from './features/users/components/user-form/user-form';
import { UserDetails } from './features/users/components/user-details/user-details';
import { Home } from './features/home/pages/home/home';
import { Register } from './features/auth/pages/register/register';
import { LoginComponent } from './features/auth/pages/login/login';
import { LoginRegister } from './features/home/login-register/login-register/login-register';
import { routeGuardGuard } from './core/guards/route-guard-guard';

export const routes: Routes = [
  // Initial welcome page
  {
    path: '',
    component: LoginRegister
  },
  {
    path: 'home',
    component: Home,
    canActivate: [routeGuardGuard]
  },
  // Bikes
  {
    path: 'bikes',
    component: BikeList,
    canActivate: [routeGuardGuard]
  },
  {
    path: 'bikes/new',
    component: BikeForm,
    canActivate: [routeGuardGuard]
  },
  {
    path: 'bikes/:id/edit',
    component: BikeForm,
    canActivate: [routeGuardGuard]
  },
  {
    path: 'bikes/:id',
    component: BikeDetails,
    canActivate: [routeGuardGuard]
  },
  // Rentals
  {
    path: 'rentals',
    component: RentalList,
    canActivate: [routeGuardGuard]
  },
  {
    path: 'rentals/new',
    component: RentalForm,
    canActivate: [routeGuardGuard]
  },
  {
    path: 'rentals/:id/edit',
    component: RentalForm,
    canActivate: [routeGuardGuard]
  },
  {
    path: 'rentals/:id',
    component: RentalDetails,
    canActivate: [routeGuardGuard]
  },
  // Users
  {
    path: 'users',
    component: UserList,
    canActivate: [routeGuardGuard]
  },
  {
    path: 'users/new',
    component: UserForm,
    canActivate: [routeGuardGuard]
  },
  {
    path: 'users/:id/edit',
    component: UserForm,
    canActivate: [routeGuardGuard]
  },
  {
    path: 'users/:id',
    component: UserDetails,
    canActivate: [routeGuardGuard]
  },
  // Authentication
  {
    path: 'register',
    component: Register
  },
  {
    path: 'login',
    component: LoginComponent
  }
];