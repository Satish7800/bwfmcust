import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { AppService } from 'src/app/services/app.service';
import { BwfmService } from 'src/app/services/bwfm/bwfm.service';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss'],
})
export class ChangePasswordComponent implements OnInit {
  constructor(public appSvc: AppService, public bwfm: BwfmService, private router: Router) {}

  ngOnInit(): void {
    this.bwfm.FrmSvc.init({
      oldPassword: new FormControl(''),
      newPassword: new FormControl(''),
      cnfPassword: new FormControl(''),
    });
  }
  todo() {
    alert('Coming up ...');
  }

  onSubmit() {
    if (this.bwfm.FrmSvc.theForm.valid) {
      const model = this.bwfm.FrmSvc.theForm.value;
      console.log('model=', model);
      this.router.navigateByUrl('/home');
      // this.bwfm.AuthSvc.signInWithUserId(model).subscribe((isTrue) => {
      //   if (isTrue) {
      //     this.router.navigateByUrl('/home');
      //   }
      // });
    }
  }

  changePassword() {}
}
