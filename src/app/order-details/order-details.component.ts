import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {OrdersDetailsService} from '../orderdetails-service';

@Component({
  selector: 'app-order-details',
  templateUrl: './order-details.component.html',
  styleUrls: ['./order-details.component.css']
})
export class OrderdetailsComponent implements OnInit{

  ordersData :any = [];
  constructor(private activateRoute:ActivatedRoute, private orderDetailsService:OrdersDetailsService){

  }
   
  //Lets take the subscription of the activateroute .. stage wenever your compoent is initlized
  ngOnInit(): void {
    this.activateRoute.params.subscribe((parameterData:any)=>{
      console.log(parameterData); // {orderID:1}

      let orders = this.orderDetailsService.getOrders();  // 2 records
      let parameterID = +parameterData.orderID;
      this.ordersData = orders.filter((record)=>{return record.Id==parameterID});
    })


    // this.activateRoute.queryParams.subscribe((parameterData:any)=>{
    //   console.log(parameterData); // {Id:1}

    //   let orders = this.orderDetailsService.getOrders();  // 2 records
    //   let parameterID = +parameterData.orderId;
    //   this.ordersData = orders.filter((record)=>{return record.Id==parameterID});
    // })


    // this.activateRoute.fragment.subscribe((parameterData:any)=>{
    //   console.log(parameterData); // {Id:1}

    //   let orders = this.orderDetailsService.getOrders();  // 2 records
    //   let parameterID = +parameterData; //"1" --> 1
    //   this.ordersData = orders.filter((record)=>{return record.Id==parameterID});
    // })
  }


  

}


