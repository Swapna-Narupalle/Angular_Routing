import { CanActivateFn } from '@angular/router';

export const canDeactivateGuard: CanActivateFn = (route, state) => {
  //create by using ng g g canDeactivate

  var isStatus = window.confirm("Are you exit???");
  if(isStatus){
    console.log("Yes");
    return true;
  }
  else{
    console.log("No");
    return false;
  }
  //return true;
};
