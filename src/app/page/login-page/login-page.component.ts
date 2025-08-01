import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { WebService } from '../../services/web.service';
import { ToastrService } from 'ngx-toastr';
import { log } from 'console';
import { UtilityService } from '../../services/utility.service';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent {
  loginForm: FormGroup;
  brId: number = 1;
  supplierList: any;
  branchList: any;

  constructor(private router: Router, private webSer: WebService, public toastr: ToastrService, private utilSer: UtilityService) {
    this.loginForm = new FormGroup({
      UserId: new FormControl('', Validators.required),
      Password: new FormControl('', [Validators.required]),
      branch: new FormControl(0, [Validators.required]),
      shop: new FormControl(0,),
    });

    this.webSer.getBranch().subscribe((data: any) => {
      this.branchList = data;
    });
    localStorage.clear();

  }



  login() {

    // let data = [{ user: this.loginForm.value.UserId, password: this.loginForm.value.Password }];

    if (this.loginForm.value.branch == 0) {
      this.toastr.warning('select the branch');
      return;
    }
    this.webSer.login(this.loginForm.value.branch, this.loginForm.value.UserId, this.loginForm.value.Password).subscribe((result: any) => {
      if (result) {
        localStorage.setItem('supId', this.loginForm.value.shop);
        localStorage.setItem('brId', this.loginForm.value.branch);
        localStorage.setItem('userId', this.loginForm.value.UserId);
        this.router.navigate(['../billing']);
        // this.router.navigate(['../newTemplate']);
      }
      else {
        this.toastr.warning('please Check UserId / Password / Branch', 'Invalid login credentials');
      }
    }, (error: any) => {
      this.toastr.error('Server Error', 'Please wait for some time');
    })

  }

  getShop() {
    this.supplierList = [];
    this.brId = this.loginForm.value.branch;
    this.branchList

    const selectedBranch = this.branchList.find((item: any) => item.branchCode === Number(this.brId));
    if (selectedBranch) {
    localStorage.setItem('branchName',selectedBranch.branchName);
    }

    this.webSer.getsupplierlistFoodCourt(this.brId).subscribe((data: any) => {
      this.loginForm.get('shop')?.setValue(0);
      this.supplierList = data;
    });
  }

  setShop() {
    let supId = this.loginForm.value.shop;
    this.supplierList.forEach((element: any) => {
      if (element.supplierCode == supId) {
        localStorage.setItem('supName', element.supplierName);
        localStorage.setItem('supGSTN', element.gstn);
      }

    });
    localStorage.setItem('supId', supId ? supId : '');
  }



  clear() {
    this.loginForm.reset();
    this.loginForm.get('branch')?.setValue(0);
  }
}
