import { Component } from '@angular/core';
import {OrdersService} from '../orders.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css']
})
export class OrdersComponent {
      
      OrdersList:any;
      constructor(private ordersService:OrdersService, private router: Router){ 
        this.OrdersList = this.ordersService.getOrders();
      }

      navOrdersDetailsPage(id:any){
          this.router.navigate(["../orders-details", id]); //Parameter
        //  this.router.navigate(["../orders-details"], {queryParams:{'orderId':id}}); //query Parameter
        //  this.router.navigate(["../orders-details"], {fragment:id}); //fragment

      }

      

      ordersNavigation(tabName:string){
        if(tabName == 'Overview'){
          this.router.navigate(['/orders/moreinfo']);
        }
        else if(tabName == 'Benifits'){
          this.router.navigate(['/orders/Benifits']);
        }
      }




}
