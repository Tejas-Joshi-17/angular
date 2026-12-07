import { CanDeactivateFn } from '@angular/router';

export const UnsavedCheckGuardGuard: CanDeactivateFn<unknown> = (
  component,
  currentRoute,
  currentState,
  nextState,
) => {
  alert(`Please save changes`)
  return false;
};
