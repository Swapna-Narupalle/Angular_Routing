import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-notfound',
  templateUrl: './notfound.component.html',
  styleUrls: ['./notfound.component.css']
})
export class NotfoundComponent implements OnInit{

  constructor(public activaterouter: ActivatedRoute){

  }
  
  errorName = "";
  ngOnInit(): void {
    this.activaterouter.data.subscribe((result)=>{    //[{ issueName : '404 Not found'}]
       console.log(result);
       this.errorName = result[0].issueName           //  404 not found
    })
  }
}
