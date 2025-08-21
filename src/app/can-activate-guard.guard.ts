import { CanActivateFn } from '@angular/router';

export const canActivateGuardGuard: CanActivateFn = (route, state) => {
  let name = "Swapna";
  if(name=="Swapna")
  {
    return true;
  }
  else
  {
    return false;
  }
  //return false;
};
