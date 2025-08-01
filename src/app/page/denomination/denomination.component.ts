import { Component, numberAttribute, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { WebService } from '../../services/web.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-denomination',
  templateUrl: './denomination.component.html',
  styleUrl: './denomination.component.scss'
})
export class DenominationComponent implements OnInit {
  denominationForm: FormGroup
  isModalVisible: boolean = false;
  brId: string | null = '';
  usrId: string | null = '';
  isSaved: boolean = false;

  constructor(private router: Router, private webSer: WebService, public toastr: ToastrService) {
    this.denominationForm = new FormGroup({
      fiveH: new FormControl(),
      twoH: new FormControl(),
      oneH: new FormControl(),
      fifty: new FormControl(),
      twenty: new FormControl(),
      ten: new FormControl(),
      five: new FormControl(),
      coins: new FormControl(),
      card: new FormControl(),
      fiveHamt: new FormControl(),
      twoHamt: new FormControl(),
      oneHamt: new FormControl(),
      fiftyamt: new FormControl(),
      twentyamt: new FormControl(),
      tenamt: new FormControl(),
      fiveamt: new FormControl(),
      coinsamt: new FormControl(),
      cardamt: new FormControl(),
      cashtotamt: new FormControl(),
      cardtotamt: new FormControl(),
      totamt: new FormControl()
    });
  }

  ngOnInit(): void {
    this.brId = localStorage.getItem('brId');
    this.usrId = localStorage.getItem('userId');
    this.webSer.getDenominationByUser(this.brId, this.usrId).subscribe((result: any) => {
      console.log(result);
      if (result) {
        this.isSaved = true;
        if (result.denO_CASH_RECEIVED_nchar != null) {
          this.denominationForm.disable();
          this.toastr.warning('Cash Submitted', 'Warning');
          return;
        }
        else {
          this.denominationForm.get('fiveH')?.setValue(result.denO_COUNT_500_bigint > 0 ? result.denO_COUNT_500_bigint / 500 : '');
          this.denominationForm.get('twoH')?.setValue(result.denO_COUNT_200_bigint > 0 ? result.denO_COUNT_200_bigint / 200 : '');
          this.denominationForm.get('oneH')?.setValue(result.denO_COUNT_100_bigint > 0 ? result.denO_COUNT_100_bigint / 100 : '');
          this.denominationForm.get('fifty')?.setValue(result.denO_COUNT_50_bigint > 0 ? result.denO_COUNT_50_bigint / 50 : '');
          this.denominationForm.get('twenty')?.setValue(result.denO_COUNT_20_bigint > 0 ? result.denO_COUNT_20_bigint / 20 : '');
          this.denominationForm.get('ten')?.setValue(result.denO_COUNT_10_bigint > 0 ? result.denO_COUNT_10_bigint / 10 : '');
          this.denominationForm.get('five')?.setValue(result.denO_COUNT_5_bigint > 0 ? result.denO_COUNT_5_bigint / 5 : '');
          this.denominationForm.get('coins')?.setValue(result.denO_COUNT_COINS_bigint > 0 ? result.denO_COUNT_COINS_bigint : '');
          this.denominationForm.get('card')?.setValue(result.denO_COUNT_CARD_bigint > 0 ? result.denO_COUNT_CARD_bigint : '');
        }
      }

    })
  }

  billingPage() {
    this.router.navigate(['../billing']);
    // this.router.navigate(['../newTemplate']);
  }
  logout() {
    localStorage.clear();
    this.router.navigate(['../login']);
  }

  onInputChange(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    const newValue = inputElement.value;
    const numericValue = newValue.replace(/[^0-9]/g, '');
    inputElement.value = numericValue;
    // this.inputValue = numericValue; 

  }
  totalCalc(val: any, sCtrlName: string, dCtrlName: string) {


    switch (sCtrlName) {
      case 'fiveH':
        this.denominationForm.get(dCtrlName)?.setValue(val ? 500 * val : 0)
        break;
      case 'twoH':
        this.denominationForm.get(dCtrlName)?.setValue(val ? 200 * val : 0)
        break;
      case 'oneH':
        this.denominationForm.get(dCtrlName)?.setValue(val ? 100 * val : 0)
        break;
      case 'fifty':
        this.denominationForm.get(dCtrlName)?.setValue(val ? 50 * val : 0)
        break;
      case 'twenty':
        this.denominationForm.get(dCtrlName)?.setValue(val ? 20 * val : 0)
        break;
      case 'ten':
        this.denominationForm.get(dCtrlName)?.setValue(val ? 10 * val : 0)
        break;
      case 'five':
        this.denominationForm.get(dCtrlName)?.setValue(val ? 5 * val : 0)
        break;
      case 'coins':
        this.denominationForm.get(dCtrlName)?.setValue(val ? val : 0);
        break;
      case 'card':
        this.denominationForm.get(dCtrlName)?.setValue(val ? val : 0);
        this.denominationForm.get('cardtotamt')?.setValue(val ? val : 0);
        break;
    }
    let cashTot = this.denominationForm.value.fiveHamt + this.denominationForm.value.twoHamt + this.denominationForm.value.oneHamt + this.denominationForm.value.fiftyamt + this.denominationForm.value.twentyamt + this.denominationForm.value.tenamt + this.denominationForm.value.fiveamt + this.denominationForm.value.coinsamt;
    this.denominationForm.get('cashtotamt')?.setValue(cashTot ? cashTot : 0);
    let total = this.denominationForm.value.cardtotamt + this.denominationForm.value.cashtotamt;
    this.denominationForm.get('totamt')?.setValue(total ? total : 0);
    // console.log(val);
  }

  formClear() {
    this.denominationForm.get('fiveH')?.setValue(0);
    this.denominationForm.get('twoH')?.setValue(0);
    this.denominationForm.get('oneH')?.setValue(0);
    this.denominationForm.get('fifty')?.setValue(0);
    this.denominationForm.get('twenty')?.setValue(0);
    this.denominationForm.get('ten')?.setValue(0);
    this.denominationForm.get('five')?.setValue(0);
    this.denominationForm.get('coins')?.setValue(0);
    this.denominationForm.get('card')?.setValue(0);
    this.denominationForm.get('fiveHamt')?.setValue(0);
    this.denominationForm.get('twoHamt')?.setValue(0);
    this.denominationForm.get('oneHamt')?.setValue(0);
    this.denominationForm.get('fiftyamt')?.setValue(0);
    this.denominationForm.get('twentyamt')?.setValue(0);
    this.denominationForm.get('tenamt')?.setValue(0);
    this.denominationForm.get('fiveamt')?.setValue(0);
    this.denominationForm.get('coinsamt')?.setValue(0);
    this.denominationForm.get('cardamt')?.setValue(0);
    this.denominationForm.get('cashtotamt')?.setValue(0);
    this.denominationForm.get('cardtotamt')?.setValue(0);
    this.denominationForm.get('totamt')?.setValue(0);
  }
  saveDenomination() {
    console.log(this.denominationForm.value.totamt);
    if (this.denominationForm.value.totamt==null || this.denominationForm.value.totamt==0 || this.denominationForm.value.totamt==undefined) {
      this.toastr.info('Denomination is Empty', 'Info');
      return;
    } else {
      let brId = localStorage.getItem('brId');
      let userId = localStorage.getItem('userId');
      let mode = this.isSaved ? "Update" : "Save";
      let data = {
        'deno500': this.denominationForm.value.fiveHamt!=null?this.denominationForm.value.fiveHamt:0, 
        'deno200': this.denominationForm.value.twoHamt!=null?this.denominationForm.value.twoHamt:0,  
        'deno100': this.denominationForm.value.oneHamt!=null?this.denominationForm.value.oneHamt:0,  
        'deno50': this.denominationForm.value.fiftyamt!=null?this.denominationForm.value.fiftyamt:0, 
        'deno20': this.denominationForm.value.twentyamt!=null?this.denominationForm.value.twentyamt:0,  
        'deno10': this.denominationForm.value.tenamt!=null?this.denominationForm.value.tenamt:0, 
        'deno5': this.denominationForm.value.fiveamt!=null?this.denominationForm.value.fiveamt:0, 
        'denoConis': this.denominationForm.value.coinsamt!=null?this.denominationForm.value.coinsamt:0,  
        'denoCard': this.denominationForm.value.cardamtamt!=null?this.denominationForm.value.cardamtamt:0, 
        "user": userId,
         "mode": mode, 
         'total': this.denominationForm.value.totamt
      }
      this.webSer.addDenomination(data, brId).subscribe((result: any) => {
        console.log(result);
        this.toastr.success('denomination updated', 'Success');
      })
    }

  }

  openModal() {
    this.isModalVisible = true;

  }

  closeModal() {
    this.isModalVisible = false;
  }
}
