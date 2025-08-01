import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MasterPageComponent } from './page/master-page/master-page.component';

const routes: Routes = [
  {path:'',component:MasterPageComponent,loadChildren:()=>import('./page/page.module').then(m=>m.PageModule)}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }