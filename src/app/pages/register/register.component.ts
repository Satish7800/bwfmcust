import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AppService } from 'src/app/services/app.service';
import { BwfmService } from 'src/app/services/bwfm/bwfm.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
})
export class RegisterComponent implements OnInit {
  error: string;
  orgnId: any;
  orgnInfo: any;

  constructor(public appSvc: AppService, public bwfm: BwfmService, private router: Router, private activatedRoute: ActivatedRoute) {
    // RegisterComponent
    this.orgnId = this.activatedRoute.snapshot.params['id'];
    this.appSvc.Process.GET(`orgn-info/${this.orgnId}`).subscribe((res) => {
      console.log('res=', res);
      this.orgnInfo = res;
      environment.orgnId = this.orgnId;
    });
  }

  ngOnInit(): void {
    this.bwfm.FrmSvc.init({
      firstName: new FormControl(''),
      lastName: new FormControl(''),
      email: new FormControl('', [Validators.email]),
      mobile: new FormControl('', [Validators.minLength(10), Validators.maxLength(10), Validators.required]),
      password: new FormControl('', [Validators.required]),
      cnfPassword: new FormControl('', [Validators.required]),
    });
  }

  get firstName() {
    return this.bwfm.FrmSvc.theForm.controls['firstName'];
  }

  get lastName() {
    return this.bwfm.FrmSvc.theForm.controls['lastName'];
  }

  get email() {
    return this.bwfm.FrmSvc.theForm.controls['email'];
  }

  get mobile() {
    return this.bwfm.FrmSvc.theForm.controls['mobile'];
  }

  get password() {
    return this.bwfm.FrmSvc.theForm.controls['password'];
  }

  get cnfPassword() {
    return this.bwfm.FrmSvc.theForm.controls['cnfPassword'];
  }

  onSubmit() {
    if (this.bwfm.FrmSvc.theForm.valid) {
      if (this.password.value !== this.cnfPassword.value) {
        this.appSvc.PopSvc.showMsg('Password does not match.');
        return;
      }
      const model = this.bwfm.FrmSvc.theForm.value;
      // console.log('model=', model);
      this.bwfm.AuthSvc.register(model).subscribe(
        (isOk) => {
          this.router.navigateByUrl('/home');
        },
        (isError) => {
          this.error = this.bwfm.AuthSvc.authError;
        }
      );
    }
  }

  todo() {
    alert('Coming up ...');
  }
}
