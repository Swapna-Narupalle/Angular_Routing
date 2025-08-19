import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-order-details',
  templateUrl: './order-details.component.html',
  styleUrls: ['./order-details.component.css']
})
export class OrderDetailsComponent implements OnInit{

  constructor(private activateRoute:ActivatedRoute){

  }
   
  //Lets take the subscription of the activateroute .. stage wenever your compoent is initlized
  ngOnInit(): void {
    this.activateRoute.params.subscribe((parameterData)=>{
      console.log(parameterData);
    })
  }

}
