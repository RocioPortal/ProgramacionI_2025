import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {      //"¿Esta persona inició sesión o es un visitante anónimo?"
  const authService = inject(AuthService);   //authservice es el servicio que maneja el login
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