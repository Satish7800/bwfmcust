import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl } from '@angular/forms';
import { AppService } from 'src/app/services/app.service';
import { BwfmService } from 'src/app/services/bwfm/bwfm.service';
import { PlaceDataService } from 'src/app/services/data-services/place-data.service';

@Component({
  selector: 'app-place-form',
  templateUrl: './place-form.component.html',
  styleUrls: ['./place-form.component.scss'],
})
export class PlaceFormComponent implements OnInit {
  frmObj: any;
  @Input() pModel = null;
  @Input() isUpdate = false;
  @Output() evtDone: EventEmitter<any> = new EventEmitter<any>();
  @Output() evtCancel: EventEmitter<any> = new EventEmitter<any>();

  constructor(public pdSvc: PlaceDataService, public appSvc: AppService, public bwfm: BwfmService) {}

  ngOnInit(): void {
    this.frmObj = {
      placeName: new FormControl(''),
      description: new FormControl(''),
    };
    this.bwfm.FrmSvc.init(this.frmObj);
  }

  resetForm() {
    this.isUpdate = false;
    this.pModel = {};
    this.bwfm.FrmSvc.reset();
  }

  setValue(pModel) {
    this.isUpdate = true;
    this.pModel = pModel;
    this.bwfm.FrmSvc.init(this.frmObj, pModel);
  }

  saveOrUpdate() {
    if (this.bwfm.FrmSvc.isValid) {
      let model = this.bwfm.FrmSvc.value;
      console.log('this.pModel=', this.pModel);
      this.pdSvc.addUpdatePlace(model).subscribe(
        (res) => {
          console.log('place saved=', res);
          if (this.pModel) {
            this.evtDone.emit({ err: false, msg: 'Place updated successfully !' });
          } else {
            this.evtDone.emit({ err: false, msg: 'Place created successfully !' });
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
