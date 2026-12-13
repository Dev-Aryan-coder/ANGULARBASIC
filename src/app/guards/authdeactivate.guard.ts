import { CanDeactivateFn } from '@angular/router';

export interface deactivate {
  canexit: () => boolean
}

export const authdeactivateGuard: CanDeactivateFn<deactivate> = (component, currentRoute, currentState, nextState) => {
  return component.canexit();
};
