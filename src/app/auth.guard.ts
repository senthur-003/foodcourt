import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import e from 'express';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const isLoggedIn = localStorage.getItem('userId');
  if (isLoggedIn == null || isLoggedIn == undefined || isLoggedIn == '') {
    return router.createUrlTree(['/login']);
  }
  else {
    return true;
  }
};
