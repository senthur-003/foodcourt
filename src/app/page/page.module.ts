import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PageRoutingModule } from './page-routing.module';
import { LoginPageComponent } from './login-page/login-page.component';
import { MasterPageComponent } from './master-page/master-page.component';
import { BillingComponent } from './billing/billing.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { FinalBillComponent } from './final-bill/final-bill.component';
import { NewBillingComponent } from './new-billing/new-billing.component';
import { ToastrModule } from 'ngx-toastr';
import { DenominationComponent } from './denomination/denomination.component';
import { TabViewPageComponent } from './tab-view-page/tab-view-page.component';
import { TabBillingComponent } from './tab-billing/tab-billing.component';
import { NewTemplateComponent } from './new-template/new-template.component';
import { IMinPrintPageComponent } from './i-min-print-page/i-min-print-page.component';

@NgModule({
  declarations: [
    LoginPageComponent,
    MasterPageComponent,
    BillingComponent,
    FinalBillComponent,
    NewBillingComponent,
    DenominationComponent,
    TabViewPageComponent,
    TabBillingComponent,
    NewTemplateComponent,
    IMinPrintPageComponent
  ],
  imports: [
    CommonModule,
    PageRoutingModule,
    ReactiveFormsModule, 
    FormsModule,
    ToastrModule.forRoot(),
    
  ]
})
export class PageModule { }
