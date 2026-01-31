import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl } from '@angular/forms';
import { AppService } from 'src/app/services/app.service';
import { BwfmService } from 'src/app/services/bwfm/bwfm.service';
import { PlaceDataService } from 'src/app/services/data-services/place-data.service';

@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.scss'],
})
export class ContactFormComponent implements OnInit {
  frmObj: any;
  @Input() cModel = null;
  @Input() pModel = null;
  @Input() isUpdate = false;
  @Output() evtDone: EventEmitter<any> = new EventEmitter<any>();
  @Output() evtCancel: EventEmitter<any> = new EventEmitter<any>();

  constructor(public pdSvc: PlaceDataService, public appSvc: AppService, public bwfm: BwfmService) {}

  ngOnInit(): void {
    this.frmObj = {
      title: new FormControl(''),
      firstName: new FormControl(''),
      lastName: new FormControl(''),
      middleName: new FormControl(''),
      email: new FormControl(''),
      altEmail: new FormControl(''),
      mobile: new FormControl(''),
      altMobile: new FormControl(''),
      phone: new FormControl(''),
      extension: new FormControl(''),
    };
    this.bwfm.FrmSvc.init(this.frmObj);
  }

  resetForm() {
    this.isUpdate = false;
    this.cModel = null;
    this.pModel = null;
    this.bwfm.FrmSvc.reset();
  }

  setValue(pModel, cModel) {
    this.isUpdate = true;
    this.cModel = cModel;
    this.pModel = pModel;
    this.bwfm.FrmSvc.init(this.frmObj, this.cModel);
  }

  saveOrUpdate() {
    if (this.bwfm.FrmSvc.isValid) {
      let model = this.bwfm.FrmSvc.value;
      console.log('this.pModel=', this.pModel);
      model.placeId = this.pModel.placeId;
      this.pdSvc.addUpdateContact(model).subscribe(
        (res) => {
          console.log('address saved=', res);
          if (this.cModel) {
            this.evtDone.emit({ err: false, msg: 'Contact updated successfully !' });
          } else {
            this.evtDone.emit({ err: false, msg: 'Contact created successfully !' });
          }
        },
        (err) => {
          this.evtDone.emit({ err: true, msg: err.message });
        }
      );
    }
  }

  calcelOp() {
    this.resetForm();
    this.evtCancel.emit();
  }
}
