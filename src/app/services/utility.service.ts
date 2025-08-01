import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { convertNumberToWords } from './numToWord.util';

@Injectable({
  providedIn: 'root'
})
export class UtilityService {
  billingItem$:any =new BehaviorSubject<any>('');
  totalQty: number=0;
  totalAmount: number=0;
  recivedAmount: number=0;
  balanceAmount: number=0;
  userId: any='';
  constructor() { }

  setBillItem(val: any,Qty:number,totAmnt:number,recAmnt:number,balAmnt:number) {
    this.billingItem$.next(val);
    this.totalQty=Qty;
    this.totalAmount=totAmnt;
    this.recivedAmount=recAmnt;
    this.balanceAmount=balAmnt;
  }

  getBillDetail(){
    const billDetail={Qty:this.totalQty,totamt:this.totalAmount,recamt:this.recivedAmount,balamt:this.balanceAmount}
    return billDetail;
  }


  convertToWords(num: number): string {
    return convertNumberToWords(num);
  }


  isAdmin(){
    this.userId = localStorage.getItem('userId');
    if(this.userId=='26148'){
      return true;
    }
    else
    {
      return false;
    }
  }

}
