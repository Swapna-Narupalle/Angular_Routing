import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { AboutusComponent } from './aboutus/aboutus.component';
import { OrderdetailsComponent } from './order-details/order-details.component';
import { OrdersComponent } from './orders/orders.component';
import { LogoutComponent } from './logout/logout.component';
import { Route, RouterModule, Routes } from '@angular/router';
import {canActivateGuardGuard} from './can-activate-guard.guard';

const routes:Routes = [
  {
    path:'',
    component: HomeComponent ,
  },
  {
    path:'about',
    component: AboutusComponent ,
  },
  {
    path:'orders',
    component: OrdersComponent,
  },
  {
    path:'orders-details',
    component: OrderdetailsComponent,
  },
   {
    path:'orders-details/:orderID',
    component: OrderdetailsComponent,
    canActivate: [canActivateGuardGuard]
  },
  {
    path:'logout',
    component: LogoutComponent,
  }
]
@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    AboutusComponent,
    OrderdetailsComponent,
    OrdersComponent,
    LogoutComponent
  ],
  imports: [
    BrowserModule,
    RouterModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
