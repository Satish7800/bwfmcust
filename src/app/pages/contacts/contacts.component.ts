import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { AppService } from 'src/app/services/app.service';
import { BwfmService } from 'src/app/services/bwfm/bwfm.service';
import { PlaceDataService } from 'src/app/services/data-services/place-data.service';
import { ContactFormComponent } from '../components/contact-form/contact-form.component';

@Component({
  selector: 'app-contacts',
  templateUrl: './contacts.component.html',
  styleUrls: ['./contacts.component.scss'],
})
export class ContactsComponent implements OnInit {
  showAddPanel = false;
  selectedPlace = null;
  selectedContact = null;
  frmObj: any;
  @ViewChild('cForm') cForm: ContactFormComponent;
  constructor(public pdSvc: PlaceDataService, public appSvc: AppService, public bwfm: BwfmService, private router: Router) {}

  showNewContact(pItem) {
    this.showAddPanel = true;
    setTimeout(() => {
      this.cForm.setValue(pItem, {});
    }, 0);
  }

  showEditContact(pItem, cItem) {
    this.showAddPanel = true;
    setTimeout(() => {
      this.cForm.setValue(pItem, cItem);
    }, 0);
  }

  deleteContact(cItem) {
    this.appSvc.PopSvc.confirmDlg('Are you sure you want to delete?').subscribe((isYes) => {
      console.log('isYes=', isYes);
      // delete contact
    });
  }

  ngOnInit(): void {
    this.getList();
  }

  getList() {
    this.pdSvc.getAllPlaces();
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
    this.cForm.resetForm();
  }
}
