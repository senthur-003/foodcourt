import { Component, ElementRef, HostListener, Inject, ViewChild, } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Items } from '../../../../public/itemList';
import { UtilityService } from '../../services/utility.service';
import { Router } from '@angular/router';
import { WebService } from '../../services/web.service';
import { ToastrService } from 'ngx-toastr';
import { DOCUMENT } from '@angular/common';


declare function printReceipt(): any;

@Component({
  selector: 'app-new-billing',
  templateUrl: './new-billing.component.html',
  styleUrl: './new-billing.component.scss'
})
export class NewBillingComponent {
  @ViewChild('scrollableContent') scrollableContentRef!: ElementRef;
  @ViewChild('topscrollableContent') topscrollableContentRef!: ElementRef;

  billingForm: FormGroup;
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
  recivedAmount: number = 0;
  balanceAmount: number = 0;
  cgst: number = 0;
  sgst: number = 0;
  totalcgst: number = 0;
  totalsgst: number = 0
  brId: string | null = '';
  supId: string | null = '';
  userId: string | null = '';
  finalBillData: any[] = [];
  shopId: number = 0;

  printer: any;
  printerStatus: any;
  supplierList: any;

  showScrollToBottom: boolean = true;
  showButton: boolean=false;

  @HostListener('window:scroll', ['$event']) 
  onWindowScroll(event: Event): void {
    const scrollTop = (event.target as Document).documentElement.scrollTop || (event.target as Document).body.scrollTop;
    this.showButton = scrollTop > 150;
    this.showScrollToBottom=!this.showButton;
    // console.log('Scroll Top:', scrollTop, 'Show Button:', this.showButton);
  }


  constructor(private utiSer: UtilityService, private router: Router, private webSer: WebService, private toastr: ToastrService,@Inject(DOCUMENT) private document: Document) {
    this.billingForm = new FormGroup({
      product: new FormControl('', Validators.required),
      rate: new FormControl('', Validators.required),
      qty: new FormControl('', Validators.required),
      shop: new FormControl(0, Validators.required)
    });

  }
  ngOnInit() {
    if (typeof window !== 'undefined') {
      this.brId = localStorage.getItem('brId');
      this.supId = localStorage.getItem('supId');
      this.userId = localStorage.getItem('userId');
      this.getShop();
    }
  }
  getShop() {
    this.webSer.getsupplierlistFoodCourt(this.brId).subscribe((data: any) => {
      this.supplierList = data;
      if (localStorage.getItem('supId')) {
        this.billingForm.get('shop')?.setValue(localStorage.getItem('supId'));
      }
    });
  }
  getSupplier() {
    this.webSer.getProdutctBySupplier(this.brId, this.supId, this.billingForm.value.product).subscribe((result: any) => {
      this.suggestionList = [];
      this.suggestionList = result;
      this.productItems = result;
      this.item = result;
    })
  }

  setShop() {
    this.supId = this.billingForm.value.shop;
    localStorage.setItem('supId', this.supId ? this.supId : '');
  }

  searchItems() {
    if (this.billingForm.value.product == null || this.billingForm.value.product.length <= 2) {
      // debugger;
      this.suggestionList = [];
      this.billingForm.get('rate')?.setValue('');
      this.billingForm.get('qty')?.setValue('');
      return;
    }
    else {
      // this.suggestionList = this.item.filter(val => val.productName.toLowerCase().includes(this.billingForm.value.product.toLowerCase()))
      this.getSupplier();
    }
  }
  seletedItem(item: any) {
    this.suggestionList = [];
    this.billingForm.get('product')?.setValue(item.productName);
    this.billingForm.get('rate')?.setValue(item.rate);
    this.productId = item.productCode;
    this.sgst = item.tax;
    this.cgst = item.tax;
  }

  addProduct() {
    if (this.billingForm.value.qty <= 0) {
      console.log('add Quantity');
      return;
    }
    let Total = this.billingForm.value.qty * this.billingForm.value.rate;
    this.billingItems.push({
      productCode: this.productId,
      name: this.billingForm.value.product,
      rate: this.billingForm.value.rate,
      quantity: this.billingForm.value.qty,
      total: Total, id: this.productId,
      isEdit: false,
      cgst: this.cgst,
      sgst: this.sgst
    });
    this.resetAll();
    this.totalCalcultion();
    this.balanceCalc();

  }
  editProduct(qty: number, id: number) {
    this.isEdit = !this.isEdit;
    this.billingItems.forEach((items: any) => {
      if (items.id == id) {
        items.isEdit = true;
      }
    })
    this.newQuantity = qty;
    this.productId = id;
  }

  deleteBillItem(id: number, qty?: number) {
    let afterDeletedItem = this.billingItems.filter(item => item.id != id);
    this.billingItems = afterDeletedItem;
    this.totalCalcultion();
    this.balanceCalc();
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

  resetAll() {
    this.billingForm.reset();
    this.suggestionList = [];
    if (localStorage.getItem('supId')) {
      this.billingForm.get('shop')?.setValue(localStorage.getItem('supId'));
    }
    // this.billingForm.get('product')?.setValue('');
    // this.billingForm.get('rate')?.setValue('');
    // this.billingForm.get('qty')?.setValue('');
  }

  totalCalcultion() {
    if (this.billingItems.length > 0) {
      this.totalQty = 0;
      this.totalAmount = 0;
      this.totalcgst = 0;
      this.totalsgst = 0;
      this.billingItems.forEach((item: any) => {
        this.totalQty = this.totalQty + parseInt(item.quantity);
        this.totalAmount = this.totalAmount + parseInt(item.total);
        this.totalcgst = this.totalcgst + Math.floor(item.total * (item.cgst / 100));
        this.totalsgst = this.totalsgst + Math.floor(item.total * (item.sgst / 100));
      })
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

  onInputChange(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    // this.newQuantity = inputElement.value.replace(/[^0-9]/g, '') as any;
    if (inputElement.value.length > 0) {
      this.newQuantity = parseInt(inputElement.value.replace(/[^0-9]/g, ''), 10);
    }
  }

  billPrint() {
    window.print();
  }

  saveBill() {
    this.utiSer.setBillItem(this.billingItems, this.totalQty, this.totalAmount, this.recivedAmount, this.balanceAmount);

    const details: { productCode: any; quantity: any; rate: any; netAmount: any; totalAmount: any; discount: any; gstAmount: any; }[] = [];

    this.billingItems.forEach((item: any) => {
      details.push({
        "productCode": parseInt(item.productCode),
        "quantity": parseInt(item.quantity),
        "rate": item.rate,
        "netAmount": parseInt(item.quantity) * item.rate,
        "totalAmount": parseInt(item.quantity) * item.rate,
        "discount": item.discount ? item.discount : 0,
        "gstAmount": item.rate * (item.cgst / 100) + item.rate * (item.sgst / 100)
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
        this.toastr.success('Order Placed','Success');
        this.finalBillData = this.billingItems;
        printReceipt();
        setTimeout(() => {
          this.finalBillData = []
        }, 2000);
      }
    }, (error: any) => { console.log(error) })
    // this.router.navigate(['../printbill']);
  }

  pageClear() {
    this.billingForm.reset();
    this.suggestionList = [];
    this.billingItems = [];
    this.totalQty = 0;
    this.totalAmount = 0;
    this.balanceAmount = 0;
    this.totalsgst = 0;
    this.totalcgst = 0;
    this.recivedAmount = 0
    this.balanceAmount = 0
  }

  ngOnDestroy(): void {
    if (this.printer) {
      this.printer.close();
    }
  }
  logout() {
    localStorage.clear();
    this.router.navigate(['../login']);
  }

  scrollToBottom(elementId: any) {
    this.showScrollToBottom=!this.showScrollToBottom;
    if (this.scrollableContentRef) {
      this.scrollableContentRef.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      console.error("Could not find the scrollableContent element.");
    }
  }

  scrollToTop(elementId: any) {
    this.showScrollToBottom=!this.showScrollToBottom;
    if (this.topscrollableContentRef) {
      this.topscrollableContentRef.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      console.error("Could not find the scrollableContent element.");
    }
  }


}
