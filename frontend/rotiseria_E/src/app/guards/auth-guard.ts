import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {      
  const authService = inject(AuthService);   
  const router = inject(Router);

    if (authService.isLoggedIn()) {
    return true;
  }

  if (confirm('Para ver esta sección tenés que iniciar sesión o registrarte. ¿Querés hacerlo ahora?')) {
    router.navigate(['/login']);
  } else {
    router.navigate(['/cliente/menu']);
  }
  return false;
};
