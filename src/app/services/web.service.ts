import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { ApiService } from './api.service';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { HttpResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class WebService {
  baseUrl = environment.apiUrl;
  constructor(private apiSer: ApiService) { }


  login(brId: any, usrId: any, pass: any) {
    return this.apiSer.get(this.baseUrl + 'login?branchCode=' + brId + '&userName=' + usrId + '&password=' + pass, { observe: 'response', responseType: 'text' });
  }

  getBranch() {
    return this.apiSer.get(this.baseUrl + 'getBranches', { observe: 'response', responseType: 'json' });
  }
  getsupplierlistFoodCourt(brcode: any) {
    // const token = localStorage.getItem('token')?localStorage.getItem('token'):'';
    // var headerToken = { 'Authorization': `Bearer ` + token };
    // return this.http.get(GlobalComponent.API_URL + 'apps/calendar/', { headers: headerToken, responseType: 'text' });
    return this.apiSer.get(this.baseUrl + 'getsupplierlistFoodCourt?branchCode=' + brcode, { observe: 'response', responseType: 'text' })
    .pipe(tap(response => console.log('API Response:', response)),
    catchError(error => {
      console.error('API Error:', error);
      return throwError(error); 
    })
  );
  }

  getProdutctBySupplier(brcode: any, supCode: any,product:any) {
    return this.apiSer.get(this.baseUrl + 'getproductsbysupplier?branchCode=' + brcode + '&supplierCode=' + supCode + '&productName=' + product, { observe: 'response', responseType: 'json' })
  }

  addFoodCourtItem(data: any) {
    return this.apiSer.post(this.baseUrl + 'addOrUpdateFoodCourt?branchCode=1', data);
  }

  addDenomination(data:any,brcode:any){
    return this.apiSer.post(this.baseUrl + 'addOrUpdateDenomination?branchCode='+ brcode , data);
  }

  getFinalBill(brCode:number,billNo:number):Observable<HttpResponse<any>>{
    return this.apiSer.get(this.baseUrl + 'tokenprintresponse?branchCode=' + brCode + '&id=' + billNo, { observe: 'response', responseType: 'json' })
  }
  getBillInvoice(brCode:number,billNo:number):Observable<HttpResponse<any>>{
    return this.apiSer.get(this.baseUrl + 'invoiceprintresponse?branchCode=' + brCode + '&id=' + billNo, { observe: 'response', responseType: 'json' })
  }
  getDenominationByUser(brCode:any,userName:any):Observable<HttpResponse<any>>{
    return this.apiSer.get(this.baseUrl + 'getDenominationByUser?branchCode=' + brCode + '&userName=' + userName, { observe: 'response', responseType: 'json' })
  }
  getProductGroup(brCode:any,supId:any){
    return this.apiSer.get(this.baseUrl + 'getProductGroupBySupplier?branchCode=' + brCode + '&supplierCode=' + supId , { observe: 'response', responseType: 'json' })
  }
  
  getProductBySupplier(brCode:any,supId:any,prodGrpId:any){
    return this.apiSer.get(this.baseUrl + 'getproductsbysupplier?branchCode=' + brCode + '&supplierCode=' + supId + '&productGroupCode=' + prodGrpId, { observe: 'response', responseType: 'json' })
  }

}
