import { AppDataService } from './../../services/appdata.service';
import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { AppService } from 'src/app/services/app.service';
import { BwfmService } from 'src/app/services/bwfm/bwfm.service';
import { PlaceDataService } from 'src/app/services/data-services/place-data.service';
import { PlaceFormComponent } from '../components/place-form/place-form.component';
import { AddressFormComponent } from '../components/address-form/address-form.component';
import { ContactFormComponent } from '../components/contact-form/contact-form.component';

@Component({
  selector: 'app-places',
  templateUrl: './places.component.html',
  styleUrls: ['./places.component.scss'],
})
export class PlacesComponent implements OnInit {
  list;
  frmObj: any;
  showAddPanelP = false;
  showAddPanelA = false;
  showAddPanelC = false;

  @ViewChild('pForm') pForm: PlaceFormComponent;
  @ViewChild('aForm') aForm: AddressFormComponent;
  @ViewChild('cForm') cForm: ContactFormComponent;

  constructor(
    public pdSvc: PlaceDataService,
    public appSvc: AppService,
    public appData: AppDataService,
    public bwfm: BwfmService,
    private cdr: ChangeDetectorRef
  ) {}

  addPlace() {
    this.showAddPanelP = true;
    setTimeout(() => {
      this.pForm.resetForm();
    }, 0);
  }

  editPlace(pItem) {
    this.showAddPanelP = true;
    setTimeout(() => {
      this.pForm.setValue(pItem);
    }, 0);
  }

  deletePlace(pItem) {
    this.appSvc.PopSvc.confirmDlg('Are you sure you want to delete?').subscribe((isYes) => {
      if (isYes) {
        console.log('pItem=', pItem);
        this.pdSvc.deletePlace(pItem).subscribe((res) => {
          this.onCancelP();
        });
      }
    });
  }

  addAddress(pItem) {
    this.showAddPanelA = true;
    setTimeout(() => {
      this.aForm.resetForm();
      this.aForm.pModel = pItem;
    }, 0);
  }

  editAddress(pItem, aItem) {
    this.showAddPanelA = true;
    setTimeout(() => {
      this.aForm.setValue(pItem, aItem);
    }, 0);
  }

  deleteAddress(aItem) {
    this.appSvc.PopSvc.confirmDlg('Are you sure you want to delete?').subscribe((isYes) => {
      if (isYes) {
        // console.log('aItem=', aItem);
        this.pdSvc.deleteAddress(aItem).subscribe((res) => {
          this.onCancelA();
        });
      }
    });
  }

  addContact(pItem) {
    this.showAddPanelC = true;
    setTimeout(() => {
      this.cForm.resetForm();
      this.cForm.pModel = pItem;
    }, 0);
  }

  editContact(pItem, cItem) {
    this.showAddPanelC = true;
    setTimeout(() => {
      this.cForm.setValue(pItem, cItem);
    }, 0);
  }

  deleteContact(cItem) {
    this.appSvc.PopSvc.confirmDlg('Are you sure you want to delete?').subscribe((isYes) => {
      if (isYes) {
        // console.log('cItem=', cItem);
        this.pdSvc.deleteContact(cItem).subscribe((res) => {
          console.log('delete contact res=', res);
          this.onCancelC();
        });
      }
    });
  }

  ngOnInit(): void {}

  onDone(res) {
    if (res.err) {
      console.log(res);
      this.appSvc.PopSvc.showMsg(res.msg);
      this.pdSvc.getAllPlaces();
    } else {
      this.showAddPanelP = false;
      this.showAddPanelA = false;
      this.showAddPanelC = false;
    }
  }

  onCancelP() {
    this.pForm.resetForm();
    this.showAddPanelP = false;
  }
  onCancelA() {
    this.aForm.resetForm();
    this.showAddPanelA = false;
  }
  onCancelC() {
    this.cForm.resetForm();
    this.showAddPanelC = false;
  }
}
