import { CanActivateFn, Router } from '@angular/router';
import { UtilityService } from './services/utility.service';
import { inject } from '@angular/core';

export const adminGuard: CanActivateFn = (route, state) => {
  const utilityService = inject(UtilityService)
  const router = inject(Router);
  

  if (utilityService.isAdmin()) {
    return true;
  } else {
    console.log('Admin guard: User is authenticated but not an admin. Redirecting to home.');
    return router.createUrlTree(['/billing']);
  }
};
