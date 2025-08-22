import { CanMatchFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const adminGuard: CanMatchFn = () => {
  const router = inject(Router);
  const role = localStorage.getItem('role');
  if (role === 'ADMIN') return true;
  router.navigateByUrl('/login');
  return false;
};
