import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { AppService } from 'src/app/services/app.service';
import { BwfmService } from 'src/app/services/bwfm/bwfm.service';
import { PlaceDataService } from 'src/app/services/data-services/place-data.service';
import { ProductDataService } from 'src/app/services/data-services/product-data.service';

@Component({
  selector: 'app-service-req-form',
  templateUrl: './service-req-form.component.html',
  styleUrls: ['./service-req-form.component.scss'],
})
export class ServiceReqFormComponent implements OnInit {
  frmObj: any;
  @Input() serviceModel = null;
  @Input() isUpdate = false;
  @Output() evtDone: EventEmitter<any> = new EventEmitter<any>();
  @Output() evtCancel: EventEmitter<any> = new EventEmitter<any>();
  err = { hasErr: false, msg: '...' };
  addressMissing = false;
  contactMissing = false;
  prodsMissing: boolean;
  addresses: any;
  contacts: any;
  prods: any;
  selectedPlace = null;

  constructor(
    public prodSvc: ProductDataService,
    public pdSvc: PlaceDataService,
    public appSvc: AppService,
    public bwfm: BwfmService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.frmObj = {
      place: new FormControl(''),
    };
    this.bwfm.FrmSvc.init(this.frmObj);
  }

  placeSelected() {
    this.selectedPlace = this.bwfm.FrmSvc.getCtrl('place').value;
    // console.log('selectedPlace=', selectedPlace);

    this.addresses = this.pdSvc.getAddressByPlaceId(this.selectedPlace.placeId);
    this.contacts = this.pdSvc.getContactsByPlaceId(this.selectedPlace.placeId);
    this.prods = this.prodSvc.getProdsByPlaceId(this.selectedPlace.placeId);

    this.err.hasErr = false;
    // check if address is present
    if (!this.addresses || this.addresses.length === 0) {
      this.addressMissing = true;
      this.err.hasErr = true;
      this.err.msg = 'No address is provided for the place.';
    }

    // check is contacts are present
    if (!this.contacts || this.contacts.length === 0) {
      this.contactMissing = true;
      this.err.hasErr = true;
      this.err.msg = 'No contact is provided for the place.';
    }

    // check if prods are present
    if (!this.prods || this.prods.length === 0) {
      this.prodsMissing = true;
      this.err.hasErr = true;
      this.err.msg = 'No product is installed at the selected place.';
    }
  }

  resetForm() {
    this.isUpdate = false;
    this.serviceModel = null;
    this.bwfm.FrmSvc.reset();
  }

  setValue(prodModel) {
    this.isUpdate = true;
    this.serviceModel = prodModel;
    this.bwfm.FrmSvc.init(this.frmObj, this.serviceModel);
  }

  saveOrUpdate() {
    console.log('this.bwfm.FrmSvc.value=', this.bwfm.FrmSvc.value);
    const model = this.bwfm.FrmSvc.value;
    this.prodSvc.saveOrUpdate(model).subscribe((res) => {
      this.evtDone.emit({ err: false, msg: 'Service request created successfully !' });
    });
  }

  calcelOp() {
    this.resetForm();
    this.evtCancel.emit();
  }

  newSrvReq(prodModel) {
    this.appSvc.PopSvc.newReqDlg(prodModel).subscribe((res) => {
      this.evtDone.emit({ err: false, msg: 'Service request created successfully !' });
    });
  }
}
