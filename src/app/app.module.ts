import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { AboutusComponent } from './aboutus/aboutus.component';
import { OrderdetailsComponent } from './order-details/order-details.component';
import { OrdersComponent } from './orders/orders.component';
import { LogoutComponent } from './logout/logout.component';
import { Route, RouterModule, Routes } from '@angular/router';
import { canActivateGuardGuard } from './can-activate-guard.guard';
import { LoginComponent } from './login/login.component';
import { canDeactivateGuard } from './can-deactivate.guard';
import { NotfoundComponent } from './notfound/notfound.component';
import { MoredetailsComponent } from './orders/moredetails/moredetails.component';
import { BenifitsComponent } from './orders/benifits/benifits.component';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'about',
    component: AboutusComponent,
  },
  {
    path: 'orders',
    component: OrdersComponent,
    children: [{
      path: 'moreinfo',
      component: MoredetailsComponent     //orders/moreinfo
    },
    {
      path: 'Benifits',                       //orders/benifits
      component: BenifitsComponent,
    }]
  },
  {
    path: 'orders-details',
    component: OrderdetailsComponent,
  },
  {
    path: 'orders-details/:orderID',
    component: OrderdetailsComponent,
    canActivate: [canActivateGuardGuard],
    canDeactivate: [canDeactivateGuard]
  },
  {
    path: 'logout',
    component: LogoutComponent,
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: '**',
    component: NotfoundComponent,
    data:[{issueName : '404 Not found'}]
  }

]
@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    AboutusComponent,
    OrderdetailsComponent,
    OrdersComponent,
    LogoutComponent,
    LoginComponent,
    NotfoundComponent,
    MoredetailsComponent,
    BenifitsComponent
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
