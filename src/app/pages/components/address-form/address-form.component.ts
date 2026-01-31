import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl } from '@angular/forms';
import { AppService } from 'src/app/services/app.service';
import { AppDataService } from 'src/app/services/appdata.service';
import { BwfmService } from 'src/app/services/bwfm/bwfm.service';
import { PlaceDataService } from 'src/app/services/data-services/place-data.service';

@Component({
  selector: 'app-address-form',
  templateUrl: './address-form.component.html',
  styleUrls: ['./address-form.component.scss'],
})
export class AddressFormComponent implements OnInit {
  frmObj: any;
  @Input() aModel = null;
  @Input() pModel = null; // this is personPlaces model
  @Input() isUpdate = false;
  @Output() evtDone: EventEmitter<any> = new EventEmitter<any>();
  @Output() evtCancel: EventEmitter<any> = new EventEmitter<any>();

  constructor(public appData: AppDataService, public pdSvc: PlaceDataService, public appSvc: AppService, public bwfm: BwfmService) {}

  ngOnInit(): void {
    this.appData.getAllDdl();
    this.frmObj = {
      name: new FormControl(''),
      addressLine1: new FormControl(''),
      addressLine2: new FormControl(''),
      note: new FormControl(''),
      city: new FormControl(''),
      state: new FormControl(''),
      country: new FormControl(''),
      zippost: new FormControl(''),
    };
    this.bwfm.FrmSvc.init(this.frmObj);
  }

  resetForm() {
    this.isUpdate = false;
    this.aModel = null;
    this.pModel = null;
    this.bwfm.FrmSvc.reset();
  }

  setValue(pModel, aModel) {
    this.isUpdate = true;
    this.aModel = aModel;
    this.pModel = pModel;
    this.bwfm.FrmSvc.init(this.frmObj, this.aModel);
  }

  saveOrUpdate() {
    if (this.bwfm.FrmSvc.isValid) {
      let model = this.bwfm.FrmSvc.value;
      console.log('this.pModel=', this.pModel);
      model.placeId = this.pModel.placeId;
      this.pdSvc.addUpdateAddress(model).subscribe(
        (res) => {
          console.log('address saved=', res);
          if (this.aModel) {
            this.evtDone.emit({ err: false, msg: 'Address updated successfully !' });
          } else {
            this.evtDone.emit({ err: false, msg: 'Address created successfully !' });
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
