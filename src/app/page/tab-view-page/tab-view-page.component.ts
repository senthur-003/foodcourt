import { Component, ElementRef, HostListener, Inject, ViewChild, } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Items } from '../../../../public/itemList';
import { UtilityService } from '../../services/utility.service';
import { Router } from '@angular/router';
import { WebService } from '../../services/web.service';
import { ToastrService } from 'ngx-toastr';
import { DOCUMENT } from '@angular/common';
import { foodCourtItem } from './items';
declare function printReceipt(): any;



@Component({
  selector: 'app-tab-view-page',
  templateUrl: './tab-view-page.component.html',
  styleUrl: './tab-view-page.component.scss'
})
export class TabViewPageComponent {
  @ViewChild('scrollableContent') scrollableContentRef!: ElementRef;
  @ViewChild('topscrollableContent') topscrollableContentRef!: ElementRef;
  showScrollToBottom: boolean = true;
  showButton: boolean = false;
  isLogoutModalVisible: boolean = false;
  isPrint: boolean = false;
  isInvoiceModalVisible: boolean = false;
  isItemModalVisible: boolean = false;
  OrderItems: any[] = [];


  @HostListener('window:scroll', ['$event'])
  onWindowScroll(event: Event): void {
    const scrollTop = (event.target as Document).documentElement.scrollTop || (event.target as Document).body.scrollTop;
    this.showButton = scrollTop > 100;
    this.showScrollToBottom = !this.showButton;
    // console.log('Scroll Top:', scrollTop, 'Show Button:', this.showButton);
  }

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

  invoiceBillNo: number | null = null;
  type: string = '';

  // itemcategory:any[]=["Drink","Food","Cookies"]

  printer: any;
  printerStatus: any;
  supplierList: any;
  billData: any = {
    "billno": 16,
    "billdate": "15-APR-2025",
    "billtime": "11:03:27 AM",
    "totQty": "4",
    "totAmt": "180",
    "billdetails": [
      {
        "sno": 1,
        "shopname": "Too M BITES",
        "productname": "Veg Puffs",
        "qty": 2,
        "amount": 40
      },
      {
        "sno": 2,
        "shopname": "Too M BITES",
        "productname": "Mini Tea",
        "qty": 2,
        "amount": 20
      },
      {
        "sno": 3,
        "shopname": "DOSA HUT",
        "productname": "Pista Dosa",
        "qty": 1,
        "amount": 80
      },
      {
        "sno": 4,
        "shopname": "DOSA HUT",
        "productname": "Regular Tea",
        "qty": 2,
        "amount": 40
      }
    ]
  }

  invoiceData: any[] = [
    {
      "suppliercode": 1,
      "shopname": "Too M BITES",
      "items": [
        {
          "productcode": 12,
          "productname": "Veg Puffs",
          "rate": 20,
          "qty": 2,
          "taxamount": "2.00",
          "amount": 40
        },
        {
          "productcode": 13,
          "productname": "Mini Tea",
          "rate": 10,
          "qty": 2,
          "taxamount": "2.00",
          "amount": 20
        }
      ]
    },
    {
      "suppliercode": 2,
      "shopname": "DOSA HUT",
      "items": [
        {
          "productcode": 14,
          "productname": "Pista Dosa",
          "rate": 80,
          "qty": 1,
          "taxamount": "4.00",
          "amount": 80
        },
        {
          "productcode": 15,
          "productname": "Regular Tea",
          "rate": 20,
          "qty": 2,
          "taxamount": "1.90",
          "amount": 40
        }
      ]
    }
  ]
  foodCourtItems: any = '';
  menuItems: any = '';
  constructor(private utiSer: UtilityService, private router: Router, private webSer: WebService, private toastr: ToastrService, @Inject(DOCUMENT) private document: Document,
  ) {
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
      // this.getShop();
      this.setShop();
      this.foodCourtItems = foodCourtItem.filter(item => {
        return item.PRDSUPPLIER_CODE === Number(this.supId)
      })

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
    if (this.billingForm.value.shop == 0 || this.billingForm.value.shop == undefined || this.billingForm.value.shop == null) {
      this.toastr.info('Shop name not found', 'Select Shop');
    }
    else {
      this.webSer.getProdutctBySupplier(this.brId, this.billingForm.value.shop, this.billingForm.value.product).subscribe((result: any) => {
        this.suggestionList = [];
        this.suggestionList = result;
        this.productItems = result;
        this.item = result;
      })
    }

  }

  setShop() {
    if (localStorage.getItem('supId')) {
      this.billingForm.get('shop')?.setValue(localStorage.getItem('supId'));
    }
    this.supId = this.billingForm.value.shop;
    this.webSer.getProductGroup(this.brId,this.supId).subscribe((result:any)=>{
      this.productItems = result;
    })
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
    this.billingForm.get('qty')?.setValue(this.billingForm.value.qty>0?this.billingForm.value.qty+1:1);
    this.productId = item.productCode;
    this.sgst = item.tax/2;
    this.cgst = item.tax/2;
    this.addProduct();
  }

  addProduct() {
    if (this.billingForm.value.qty <= 0) {
      console.log('add Quantity');
      return;
    }
    let Total = this.billingForm.value.qty * this.billingForm.value.rate;
    if(this.billingItems.some(item=>item.id==this.productId)){
      this.billingItems.forEach((item:any)=>{
        if(item.productCode==this.productId){
          item.quantity= Number(item.quantity)+1;
          item.total= item.rate * item.quantity;
        }
        // productCode: this.productId,
        // name: this.billingForm.value.product,
        // rate: this.billingForm.value.rate,
        // quantity: this.billingForm.value.qty,
        // total: Total,
        // id: this.productId,
        // isEdit: false,
        // cgst: this.cgst,
        // sgst: this.sgst
      });
    }
    else{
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
    if (localStorage.getItem('supId')) {
      this.billingForm.get('shop')?.setValue(localStorage.getItem('supId'));
    }
    // this.billingForm.get('product')?.setValue('');
    // this.billingForm.get('rate')?.setValue('');
    // this.billingForm.get('qty')?.setValue('');
  }

  resetBillForm() {
    this.billingForm.reset();
    if (localStorage.getItem('supId')) {
      this.billingForm.get('shop')?.setValue(localStorage.getItem('supId'));
    }
    // this.billingForm.get('shop')?.setValue('');
    // localStorage.removeItem('supId');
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



  billPrint() {
    this.finalBillData = this.billData;
    // printReceipt();
    this.printPage();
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
        this.toastr.success('Order Placed', 'Success');

        this.webSer.getFinalBill(Number(this.brId), result).subscribe((data: any) => {
          if (data) {
            this.finalBillData = data;
            this.type = 'bill';
            this.isPrint = true;
            printReceipt();
            // this.printPage();

            setTimeout(() => {
              this.finalBillData = [];
              this.isPrint = false;
              this.type = '';
            }, 5000);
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

  denomination() {
    this.router.navigate(['../denomination']);
  }

  onInputChange(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    const newValue = inputElement.value;
    const numericValue = newValue.replace(/[^0-9]/g, '');
    inputElement.value = numericValue;
  }

  openModal(val: string) {
    if (val == 'logout') {
      this.isLogoutModalVisible = true;
    }
    else if (val == 'invoice') {
      this.isInvoiceModalVisible = true;
    }
    else if (val == 'itemMenu') {
      this.isItemModalVisible = true;
    }
  }

  closeModal(val: string) {
    if (val == 'logout') {
      this.isLogoutModalVisible = false;
    }
    else if (val == 'invoice') {
      this.isInvoiceModalVisible = false;
    }
    else if (val == 'itemMenu') {
      this.isItemModalVisible = false;
    }

  }
  printInvoice() {
    if (this.invoiceBillNo) {
      this.webSer.getBillInvoice(Number(this.brId), this.invoiceBillNo).subscribe((data: any) => {
        if (data) {
          this.finalBillData = data;
          this.isInvoiceModalVisible = false;
          this.type = 'invoice';
          this.isPrint = true;
          printReceipt();
          // this.printPage();
          // this.triggerPrint();
          setTimeout(() => {
            // this.printPage();

            this.finalBillData = [];
            this.isPrint = false;
            this.type = '';
            this.invoiceBillNo = null;
          }, 5000);
        }
      })
    }
    else {
      this.toastr.warning('Invalid bill no', 'Warning');
    }
  }

  printPage() {
    // window.print();
    // const customPrintOptions: PrintOptions = new PrintOptions({
    //   printSectionId: 'printContent',
    // });
    // this.printService.print(customPrintOptions)
  }

  triggerPrint() {
    // this.printDirective.print();
  }

  getProdItems(val: string) {
    this.menuItems = []
    // switch (val) {
    //   case 'Drink':
    //     this.menuItems = ['Tea', 'Coffee', 'Juice'];
    //     this.openModal('itemMenu');
    //     break;
    //   case 'Food':
    //     this.menuItems = ['Idly / Dosa / Veg-briyani', 'Pizaa', 'Sandwitch', 'Burger'];
    //     this.openModal('itemMenu');
    //     break;
    //   case 'Snacks':
    //     this.menuItems = ['Puffs', 'French-fries', 'Biscuit', 'Salad', 'chocolate'];
    //     this.openModal('itemMenu');
    //     break;
    //   case 'IceCream':
    //     this.menuItems = ['Arun IceCream','Kulfi/Malai'];
    //     this.openModal('itemMenu');
    //     break;
    // }
    this.webSer.getProductBySupplier(this.brId,this.supId,val).subscribe((result:any)=>{
      this.OrderItems=result
    })

  }

  setSelectItem(val: string) {
    switch (val) {
      case 'Tea':
      case 'Coffee':
        this.OrderItems = foodCourtItem.filter(item => { return item.PGRCODE_int === 15 })
        // console.log( this.OrderItems);
        break;
      case 'Juice':
        this.OrderItems = foodCourtItem.filter(item => { return (item.PGRCODE_int === 4 || item.PGRCODE_int === 6 || item.PGRCODE_int === 16 || item.PGRCODE_int === 28) })
        break;
      case 'Idly / Dosa / Veg-briyani':
        this.OrderItems = foodCourtItem.filter(item => { return item.PGRCODE_int === 25 })
        break;
      case 'Pizaa':
        this.OrderItems = foodCourtItem.filter(item => { return item.PGRCODE_int === 7 })
        break;
      case 'Sandwitch':
        this.OrderItems = foodCourtItem.filter(item => { return item.PGRCODE_int === 8 })
        break;
      case 'Burger':
        this.OrderItems = foodCourtItem.filter(item => { return item.PGRCODE_int === 1 })
        break;
      case 'Puffs':
        this.OrderItems = foodCourtItem.filter(item => { return item.PGRCODE_int === 19 })
        break;
      case 'French-fries':
        this.OrderItems = foodCourtItem.filter(item => { return item.PGRCODE_int === 18 })
        break;
      case 'Biscuit':
        this.OrderItems = foodCourtItem.filter(item => { return item.PGRCODE_int === 3 })
        break;
      case 'Salad':
        this.OrderItems = foodCourtItem.filter(item => { return item.PGRCODE_int === 17 })
        break;
      case 'chocolate':
        this.OrderItems = foodCourtItem.filter(item => { return item.PGRCODE_int === 27 })
        break;
      case 'Arun IceCream':
        this.OrderItems = foodCourtItem.filter(item => { return item.PGRCODE_int === 24  })
        break;
      case 'Kulfi/Malai':
        this.OrderItems = foodCourtItem.filter(item => { return  item.PGRCODE_int === 5 })
        break;


    }
    this.closeModal('itemMenu');

  }

}
