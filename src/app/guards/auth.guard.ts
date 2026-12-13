import { CanActivateFn, Router } from '@angular/router';
import { LoginserviceService } from '../services/loginservice.service';
import { inject } from '@angular/core';
export const authGuard: CanActivateFn = (route, state) => {
  return true;

  let loginservice = inject(LoginserviceService)
  let router = inject(Router)
  if (loginservice.isAuthenticatedd()) {
    return true
  } else {
    router.navigate(["/"])
    return false;
  }
};
