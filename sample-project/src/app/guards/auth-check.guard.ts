import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const AuthCheckGuard: CanActivateFn = (route, state) => {
  const _router = inject(Router);

  let isLoggedIn = sessionStorage.getItem(`isLoggedIn`);
  if (isLoggedIn === `false` || isLoggedIn === null) {
    alert(`Please Login In !!!`);
    _router.navigate(['login']);
    return false;
  } 
  
  return true;

};
