import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { AppService } from 'src/app/services/app.service';
import { AppDataService } from 'src/app/services/appdata.service';
import { BwfmService } from 'src/app/services/bwfm/bwfm.service';
import { PlaceDataService } from 'src/app/services/data-services/place-data.service';
import { AddressFormComponent } from '../components/address-form/address-form.component';

@Component({
  selector: 'app-addresses',
  templateUrl: './addresses.component.html',
  styleUrls: ['./addresses.component.scss'],
})
export class AddressesComponent implements OnInit {
  showAddPanel = false;
  frmObj: any;

  @ViewChild('aForm') aForm: AddressFormComponent;
  constructor(public appData: AppDataService, public appSvc: AppService, public bwfm: BwfmService, private router: Router, public pdSvc: PlaceDataService) {}

  showAddAddress(pItem) {
    this.showAddPanel = true;
    setTimeout(() => {
      this.aForm.setValue(pItem, {});
    }, 0);
  }

  showEditAddress(pItem) {
    this.showAddPanel = true;
    let aItem = this.pdSvc.getAddressByPlaceId(pItem.placeId)[0];
    setTimeout(() => {
      this.aForm.setValue(pItem, aItem);
    }, 0);
  }

  deleteAddress(pItem) {
    let aItem = this.pdSvc.getAddressByPlaceId(pItem.placeId)[0];
    this.appSvc.PopSvc.confirmDlg('Are you sure you want to delete this address ?').subscribe((isYes) => {
      if (isYes) {
        console.log('aItem=', aItem);
        this.pdSvc.deleteAddress(aItem).subscribe((res) => {
          this.onCancel();
        });
      }
    });
  }

  ngOnInit(): void {
    this.appData.getAllDdl();
  }

  onDone(res) {
    if (res.err) {
      // dont hide
    } else {
      this.showAddPanel = false;
    }
  }

  onCancel() {
    this.showAddPanel = false;
    this.aForm.resetForm();
  }
}
