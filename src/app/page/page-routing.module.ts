import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginPageComponent } from './login-page/login-page.component';
import { BillingComponent } from './billing/billing.component';
import { FinalBillComponent } from './final-bill/final-bill.component';
import { NewBillingComponent } from './new-billing/new-billing.component';
import { DenominationComponent } from './denomination/denomination.component';
import { TabViewPageComponent } from './tab-view-page/tab-view-page.component';
import { TabBillingComponent } from './tab-billing/tab-billing.component';
import { NewTemplateComponent } from './new-template/new-template.component';
import { IMinPrintPageComponent } from './i-min-print-page/i-min-print-page.component';
import { adminGuard } from '../admin.guard';
import { authGuard } from '../auth.guard';

const routes: Routes = [
  {
    path: 'login',
    component: LoginPageComponent
  },
  { 
    path:'billing',
    component:NewTemplateComponent,
     canActivate: [authGuard]
  },
    {
    path: 'printbill',
    component: FinalBillComponent,
    canActivate: [adminGuard]
  },
   {
    path: 'denomination',
    component: DenominationComponent
  },
  // {
  //   path: 'billing',
  //   component: BillingComponent
  // },
  // {
  //   path: 'newbill',
  //   component: NewBillingComponent
  // },
  // {
  //   path: 'denomination',
  //   component: DenominationComponent
  // },
  // {
  //   path: 'touchUi',
  //   component: TabViewPageComponent
  // },
  // {
  //   path: 'tabBill',
  //   component: TabBillingComponent
  // },
  
  // {path:'imin',
  //   component:IMinPrintPageComponent
  // },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PageRoutingModule { }
