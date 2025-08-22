import { Component, ElementRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  constructor(private router:Router){

  }

  @ViewChild('loginTextbox') LoginText: ElementRef<any>;

  evtLogin() {
    let name = this.LoginText.nativeElement.value;

    let stuName = localStorage.getItem("stuName");
    if (stuName == name) {
      console.log("Yes, You are having the permission");
      this.router.navigate(['../orders']);
    }
    else {
       console.log("No, You donthave the permission");
       localStorage.setItem("stuName", "Swapna");
    }
  }
}
