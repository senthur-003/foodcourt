import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { WebService } from '../../services/web.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { UtilityService } from '../../services/utility.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import $ from 'jquery';
declare function printReceipt(): any;
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-new-template',
  templateUrl: './new-template.component.html',
  styleUrl: './new-template.component.scss'
})
export class NewTemplateComponent implements OnInit {
  @ViewChild('scrollableContent') scrollableContentRef!: ElementRef;
  @ViewChild('topscrollableContent') topscrollableContentRef!: ElementRef;
  showScrollToBottom: boolean = true;
  showButton: boolean = false;
  isLogoutModalVisible: boolean = false;
  isPrint: boolean = false;
  isInvoiceModalVisible: boolean = false;
  isSaveBill: boolean = false;
  OrderItems: any;

  productItems: any = [];
  item: any[] = [];
  suggestionList: any[] = [];
  searchTerm: string = '';
  rate: number = 0;
  billingItems: any[] = [];
  quantity: number = 0;
  productId: any;
  isEdit: boolean = false;
  newQuantity: number = 0;
  totalQty: number = 0;
  totalAmount: number = 0;
  recivedAmount: number | null = null;
  balanceAmount: number = 0;
  cgst: number = 0;
  sgst: number = 0;
  totalcgst: number = 0;
  totalsgst: number = 0
  brId: string | null = '';
  supId: string | null = '';
  userId: string | null = '';
  finalBillData: any = {};
  shopId: number = 0;
  shopGST:string|null='';
  branchName:string|null=''

  invoiceBillNo: number | null = null;
  type: string = 'bill';
  billingForm: any;
  selectedCategory: string = ''
  itemDetailsLable: string = "Item Details";
  categoryLable: string = "Category";
  discount: number = 0;
  OrderItems1: any;
  totAmtInWords: string = '';
  supName: string | null = '';


  title = 'thermal-printer-app';
  status: boolean = false;
  printerIp: string = '10.10.2.99:9100';
  printStatusSubscription: Subscription | undefined;

  constructor(private webSer: WebService, private utiSer: UtilityService, private toastr: ToastrService, private router: Router) {
    // super();
    this.billingForm = new FormGroup({
      product: new FormControl('', Validators.required),
      rate: new FormControl('', Validators.required),
      qty: new FormControl('', Validators.required),
      shop: new FormControl(0, Validators.required)
    });

    this.brId = localStorage.getItem('brId');
    this.supId = localStorage.getItem('supId');
    this.userId = localStorage.getItem('userId');
    this.supName = localStorage.getItem('supName');
    this.shopGST= localStorage.getItem('supName');
    this.branchName= localStorage.getItem('branchName');
    this.webSer.getProductGroup(this.brId, this.supId).subscribe((result: any) => {
      this.productItems = result;
    })
    this.openFullscreen(document.documentElement);





  }

  ngOnInit(): void {
    this.openFullscreen(document.documentElement);
    // this.fullScreen();
    this.getProdItems('1', 'CHAT ITEMS');
  }


  getProdItems(val: string, name: string) {
    this.searchTerm = ''
    this.selectedCategory = name;

    this.webSer.getProductBySupplier(this.brId, this.supId, val).subscribe((result: any) => {
      this.OrderItems = result;
      this.OrderItems1 = result;
    })
  }

  onInputChange(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    const newValue = inputElement.value;
    const numericValue = newValue.replace(/[^0-9]/g, '');
    inputElement.value = numericValue;
  }

  modifyItems(id: number) {
    if (this.newQuantity == 0 && typeof this.newQuantity !== 'number') {
      this.deleteBillItem(id);
    }
    this.billingItems = this.billingItems.map((item: any) => {
      if (item.id === id) {
        return {
          ...item,
          total: item.rate * this.newQuantity,
          quantity: this.newQuantity,
        };
      }
      return item;
    });
    this.billingItems.forEach((items: any) => {
      if (items.id == id) {
        items.isEdit = false;
      }
    })
    this.isEdit = !this.isEdit;
    this.totalCalcultion();
    this.balanceCalc();
  }

  editProduct(qty: number, id: number) {
    this.isEdit = !this.isEdit;
    this.billingItems.forEach((items: any) => {
      if (items.id == id) {
        items.isEdit = true;
      }
      else {
        items.isEdit = false;
      }
    })
    this.newQuantity = qty;
    this.productId = id;
  }

  totalCalcultion() {
    this.totalQty = 0;
    this.totalAmount = 0;
    this.totalcgst = 0;
    this.totalsgst = 0;
    if (this.billingItems.length > 0) {
      this.billingItems.forEach((item: any) => {
        this.totalQty = this.totalQty + parseInt(item.quantity);
        this.totalAmount = this.totalAmount + parseInt(item.total);
        this.totalcgst = this.totalcgst + Math.floor(item.total * (item.cgst / 100));
        this.totalsgst = this.totalsgst + Math.floor(item.total * (item.sgst / 100));
        this.totAmtInWords = this.utiSer.convertToWords(this.totalAmount);
      })
    }
    else {
      this.resetBillForm();
    }
  }

  balanceCalc() {
    if (Number(this.recivedAmount) > this.totalAmount) {
      this.balanceAmount = Number(this.recivedAmount) - this.totalAmount;
    }
    else {
      this.balanceAmount = 0;
    }
  }
  deleteBillItem(id: number, qty?: number) {
    let afterDeletedItem = this.billingItems.filter(item => item.id != id);
    this.billingItems = afterDeletedItem;
    this.totalCalcultion();
    this.balanceCalc();
  }

  seletedItem(item: any) {
    this.suggestionList = [];
    this.billingForm.get('product')?.setValue(item.productName);
    this.billingForm.get('rate')?.setValue(item.rate);
    this.billingForm.get('qty')?.setValue(this.billingForm.value.qty > 0 ? this.billingForm.value.qty + 1 : 1);
    this.productId = item.productCode;
    this.sgst = item.tax / 2;
    this.cgst = item.tax / 2;
    this.addProduct();
    // this.searchItem();
  }

  addProduct() {
    if (this.billingForm.value.qty <= 0) {
      console.log('add Quantity');
      return;
    }
    let Total = this.billingForm.value.qty * this.billingForm.value.rate;
    if (this.billingItems.some(item => item.id == this.productId)) {
      this.billingItems.forEach((item: any) => {
        if (item.productCode == this.productId) {
          item.quantity = Number(item.quantity) + 1;
          item.total = item.rate * item.quantity;
        }

      });
    }
    else {
      this.billingItems.push({
        productCode: this.productId,
        name: this.billingForm.value.product,
        rate: this.billingForm.value.rate,
        quantity: this.billingForm.value.qty,
        total: Total,
        id: this.productId,
        isEdit: false,
        cgst: this.cgst,
        sgst: this.sgst
      });
    }

    this.resetAll();
    this.totalCalcultion();
    this.balanceCalc();

  }

  resetAll() {
    this.billingForm.reset();
    if (localStorage.getItem('supId')) {
      this.billingForm.get('shop')?.setValue(localStorage.getItem('supId'));
    }
    this.searchTerm = '';
  }

  resetBillForm() {
    this.billingForm.reset();
    if (localStorage.getItem('supId')) {
      this.billingForm.get('shop')?.setValue(localStorage.getItem('supId'));
    }
    this.billingItems = [];
    // this.billingForm.get('product')?.setValue('');
    // this.billingForm.get('rate')?.setValue('');
    // this.billingForm.get('qty')?.setValue('');
    this.totalQty = 0;
    this.totalAmount = 0;
    this.totalcgst = 0;
    this.totalsgst = 0;
    this.getProdItems('1', 'CHAT ITEMS');
    this.searchTerm = '';
    // this.totAmtInWords=''
  }

  capitalizeFirstLetter(text: string) {

    text = text.toLowerCase();
    return text.charAt(0).toUpperCase() + text.slice(1);
  }
  openFullscreen(element: HTMLElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    }
  }

  fullScreen() {
    let elem = document.documentElement as HTMLElement & {
      requestFullscreen?: () => Promise<void>;
      mozRequestFullScreen?: () => Promise<void>;
      msRequestFullscreen?: () => Promise<void>;
      webkitRequestFullscreen?: () => Promise<void>;
    };

    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if (elem.mozRequestFullScreen) {
      elem.mozRequestFullScreen();
    } else if (elem.webkitRequestFullscreen) {
      elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
      elem.msRequestFullscreen();
    }
  }

  saveBill() {
    this.utiSer.setBillItem(this.billingItems, this.totalQty, this.totalAmount, Number(this.recivedAmount), this.balanceAmount);

    const details: { productCode: any; quantity: any; rate: any; netAmount: any; totalAmount: any; discount: any; gstAmount: any; taxPercent: any }[] = [];

    this.billingItems.forEach((item: any) => {
      details.push({
        "productCode": parseInt(item.productCode),
        "quantity": parseInt(item.quantity),
        "rate": item.rate,
        "netAmount": parseInt(item.quantity) * item.rate,
        "totalAmount": parseInt(item.quantity) * item.rate,
        "discount": item.discount ? item.discount : 0,
        "gstAmount": item.rate * (item.cgst / 100) + item.rate * (item.sgst / 100),
        "taxPercent": item.sgst
      })
    })
    const data = {
      "branchCode": Number(this.brId),
      "totalQuantity": this.totalQty,
      "totalAmount": this.totalAmount,
      "totalTax": this.totalcgst + this.totalsgst,
      "userCode": Number(this.userId),
      "receive": Number(this.recivedAmount),
      "balance": this.balanceAmount,
      "cardNo": "",
      "cardValue": 0,
      "details": details
    }
    this.webSer.addFoodCourtItem(data).subscribe((result: any) => {
      if (result) {
        this.pageClear();
        // this.toastr.success('Order Placed', 'Success');
        this.closeModal('cash');

        this.webSer.getFinalBill(Number(this.brId), result).subscribe((data: any) => {
          if (data) {
            this.finalBillData = data;
            this.type = 'bill';
            this.isPrint = true;
            this.totalQty = this.finalBillData.billdetails.length;
            this.finalBillData.billdetails.forEach((element: any) => {
              this.totalAmount = this.totalAmount + (element.amount * element.qty);
            });
            this.totalsgst = this.totalAmount * (5 / 100);
            // printReceipt();
            // this.printPage();
            setTimeout(() => {
              this.billPrint();
            }, 5000);
            setTimeout(() => {
              this.finalBillData = [];
              this.isPrint = false;
              this.type = '';
              this.pageClear();
              window.location.reload();
            }, 10000)


          }
        })

        if (localStorage.getItem('supId')) {
          this.billingForm.get('shop')?.setValue(localStorage.getItem('supId'));
        }
      }
    }, (error: any) => { console.log(error) })
  }
  pageClear() {
    this.resetBillForm();
    this.suggestionList = [];
    this.billingItems = [];
    this.totalQty = 0;
    this.totalAmount = 0;
    this.balanceAmount = 0;
    this.totalsgst = 0;
    this.totalcgst = 0;
    this.recivedAmount = 0
    this.balanceAmount = 0
    this.searchTerm = ''
  }
  searchItem() {
    let newList = this.OrderItems1.filter((val: any) => val.productName.toLowerCase().includes(this.searchTerm.toLowerCase()));
    console.log(newList);
    this.OrderItems = newList;
  }
  logout() {
    localStorage.clear();
    this.router.navigate(['../login']);
  }

  openModal(val: string) {
    if (val == 'logout') {
      this.isLogoutModalVisible = true;
    }
    else if (val == 'invoice') {
      this.isInvoiceModalVisible = true;
    }
    else if (val == 'cash') {
      this.isSaveBill = true;
    }
  }

  closeModal(val: string) {
    if (val == 'logout') {
      this.isLogoutModalVisible = false;
    }
    else if (val == 'invoice') {
      this.isInvoiceModalVisible = false;
      this.invoiceBillNo = null;
    }
    else if (val == 'cash') {
      this.recivedAmount = null;
      this.isSaveBill = false;
    }

  }

  printInvoice() {
    if (this.invoiceBillNo) {
      this.webSer.getBillInvoice(Number(this.brId), this.invoiceBillNo).subscribe((data: any) => {
        if (data) {
          this.finalBillData = data;
          this.isInvoiceModalVisible = false;
          this.isPrint = true;
          this.type = 'invoice';
          // printReceipt();
          // this.printPage();
          // this.triggerPrint();

          setTimeout(() => {
            this.billPrint();
          }, 5000);
          setTimeout(() => {
            this.finalBillData = [];
            this.isPrint = false;
            this.type = '';
            this.pageClear();
            window.location.reload();
          }, 10000)


        }
      })
    }
    else {
      this.toastr.warning('Invalid bill no', 'Warning');
    }
  }

  // triggerPrint() {
  //   this.printDirective.print();
  // }
  denomination() {
    this.router.navigate(['../denomination']);
  }

  scrollToBottom(elementId: any) {
    this.showScrollToBottom = !this.showScrollToBottom;
    if (this.scrollableContentRef) {
      this.scrollableContentRef.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      console.error("Could not find the scrollableContent element.");
    }
  }

  scrollToTop(elementId: any) {
    this.showScrollToBottom = !this.showScrollToBottom;
    if (this.topscrollableContentRef) {
      this.topscrollableContentRef.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      console.error("Could not find the scrollableContent element.");
    }
  }

  printDivContent(divId: string): void {
    const printContents: string | undefined = $(`#${divId}`).html();
    if (printContents) {
      const originalContents: string | undefined = $('body').html();
      $('body').html(printContents);
      window.print();
      $('body').html(originalContents);
    }

  }

  billPrint() {
    this.printDivContent('PrintContent');
  }

  edititem(val: any) {
    // console.log(val);
    this.billingItems.forEach((item: any) => {
      if (item.id == val) {
        item.isEdit = !item.isEdit;
      }
    })
  }

  numberToWords(val: any) {
    this.totAmtInWords = this.utiSer.convertToWords(val);
  }

  // transform(value: string, maxLength: number): any {
  //   const suffix = value && value.length > maxLength ? "..." : "";
  //   return super.transform(value, 0, maxLength) + suffix;
  // }


}
