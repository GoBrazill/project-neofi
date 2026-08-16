import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { GoogleApi } from '../services/google-api';

export const authorizedGuard: CanActivateFn = (route, state) => {
  const router = inject(Router)
  const googleApi = inject(GoogleApi)

  if (googleApi.isLoggedIn()) {
    return true
  }

  return router.navigate(['/']);
};
