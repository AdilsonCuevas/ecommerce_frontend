import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { map } from 'rxjs';
import { selectUserRole } from '../../features/auth/store/auth.selectors';

export const adminGuard: CanActivateFn = () => {
  const store = inject(Store);
  const router = inject(Router);

  return store.select(selectUserRole).pipe(
    map((role) => {
      if (role !== 'admin') {
        router.navigate(['/']);
        return false;
      }
      return true;
    })
  );
};