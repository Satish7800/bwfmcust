import { Component, EventEmitter, Inject, Input, OnInit, Output, ViewChild } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { SpeechToTextComponent } from 'src/app/comps/speech-to-text/speech-to-text.component';
import { AppService } from 'src/app/services/app.service';
import { AppDataService } from 'src/app/services/appdata.service';
import { BwfmService } from 'src/app/services/bwfm/bwfm.service';
import { PlaceDataService } from 'src/app/services/data-services/place-data.service';
import { SrvReqDataService } from 'src/app/services/data-services/srvreq-data.service';

@Component({
  selector: 'app-create-new-request-wo-prod',
  templateUrl: './create-new-request-wo-prod.component.html',
  styles: [
  ]
})
export class CreateNewRequestWoProdComponent implements OnInit {
  @ViewChild('speech') speech: SpeechToTextComponent;
  @Output() evtDone: EventEmitter<any> = new EventEmitter<any>();
  @Output() evtCancel: EventEmitter<any> = new EventEmitter<any>();
  frmObj: any;
  inProgress = false;
  uploadedImages = [];

  constructor(
    public dialogRef: MatDialogRef<CreateNewRequestWoProdComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public appData: AppDataService,
    public srvReqData: SrvReqDataService,
    public pdSvc: PlaceDataService,
    public appSvc: AppService,
    public bwfm: BwfmService
  ) { }

  getFirstCaps(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  acceptText() {
    let str = '';
    if (this.frmObj.descr.value === '') {
      str = this.getFirstCaps(this.speech.recogText);
    } else {
      str = this.frmObj.descr.value + '. ' + this.getFirstCaps(this.speech.recogText);
    }
    this.frmObj.descr.setValue(str);
    this.speech.stopService();
  }

  clearText() {
    this.speech.recogText = '';
    this.speech.tempText = '';
    this.speech.clearText();
  }

  ngOnInit(): void {
    this.appData.getAllDdl();
    this.frmObj = {
      descr: new FormControl('', Validators.required),
      reqTpl: new FormControl('', Validators.required),
    };
    this.bwfm.FrmSvc.init(this.frmObj);
  }

  onNoClick(): void {
    this.dialogRef.close(false);
  }

  // onFileChanged(event) {
  //   // onFileChanged(event) {
  //   console.log('event=', event);
  //   const selectedFile = event.target.files[0];
  //   this.appSvc.uploadImage(selectedFile).subscribe((res: any) => {
  //     this.uploadedImages.push(res.data);
  //   });
  // }

  onYesClick() {
    // create service request
    let model = this.data.nrModel;
    // get address
    let address = this.pdSvc.getAddressByPlaceId(model.placeId)[0];
    // get contact
    let contact = this.pdSvc.getContactsByPlaceId(model.placeId)[0]; // todo: pick the primary contact
    model.descr = this.bwfm.FrmSvc.getCtrl('descr').value;
    model.address = address;
    model.contact = contact;

    if (model.descr === '') {
      this.appSvc.PopSvc.showMsg('Please provide request description');
      return;
    }
    model.reqT = this.bwfm.FrmSvc.getCtrl('reqTpl').value;
    this.inProgress = true;
    // model.uploadedImages = this.uploadedImages;
    this.srvReqData.saveReq(model).subscribe((res) => {
      this.inProgress = false;
      this.dialogRef.close(true);
    });
  }

}
