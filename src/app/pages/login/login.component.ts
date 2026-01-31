import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { AppService } from 'src/app/services/app.service';
import { BwfmService } from 'src/app/services/bwfm/bwfm.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  errMsg = null;
  constructor(public appSvc: AppService, public bwfm: BwfmService, private router: Router) { }

  ngOnInit(): void {
    this.bwfm.FrmSvc.init({
      userid: new FormControl(''),
      password: new FormControl(''),
      remember: new FormControl(false),
    });
  }

  todo() {
    alert('Coming up ...');
  }

  onSubmit() {
    if (this.bwfm.FrmSvc.theForm.valid) {
      const model = this.bwfm.FrmSvc.theForm.value;
      // console.log('model=', model);
      // this.router.navigateByUrl('/home');
      this.bwfm.AuthSvc.signInWithUserId(model).subscribe(
        {
          next: (isTrue) => {
            if (isTrue) {
              this.router.navigateByUrl('/home');
            }
          },
          error: (err) => {
            console.log('MSG 182345: ', err);
            this.errMsg = err.data;
          }
        });
    }
  }
}
