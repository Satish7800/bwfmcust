import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AppService } from '../app.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PlaceDataService {
  personPlaces = null;
  placeAddresses = null;
  placeContacts = null;
  places = null;
  addresses = null;
  contacts = null;

  constructor(private http: HttpClient, private appSvc: AppService) {
    this.getAllPlaces();
  }

  get countPlaces() {
    if (this.personPlaces) {
      return this.personPlaces.length;
    }
    return 0;
  }

  getAddressByPlaceId(placeId) {
    // console.log('placeAddresses=', this.placeAddresses, placeId);
    const filteredAddrress = this.placeAddresses.filter((t) => t.parentId === placeId);
    // console.log('filteredAddrress=', filteredAddrress);
    return filteredAddrress;
  }
  countAddressByPlaceId(placeId) {
    const address = this.getAddressByPlaceId(placeId);
    return address.length;
  }
  hasAddress(placeId) {
    const addressCount = this.countAddressByPlaceId(placeId);
    // console.log('addressCount=', addressCount);
    return this.countAddressByPlaceId(placeId) !== 0;
  }

  getContactsByPlaceId(placeId) {
    return this.placeContacts.filter((t) => t.parentId === placeId);
  }

  countContactsByPlaceId(placeId) {
    return this.getContactsByPlaceId(placeId).length;
  }

  hasContacts(placeId) {
    return this.countContactsByPlaceId(placeId) !== 0;
  }

  // get main object
  getPlaceById(placeId) {
    return this.places.filter((t) => t._id === placeId);
  }

  // get main object
  getContactById(contactId) {
    return this.contacts.filter((t) => t._id === contactId);
  }

  // get main object
  getAddressById(addressId) {
    return this.addresses.filter((t) => t._id === addressId);
  }

  getAllPlaces() {
    this.appSvc.Process.GET('my-places').subscribe((res: any) => {
      // console.log('res=', res);
      this.personPlaces = res.personPlaces;
      this.placeAddresses = res.placeAddresses;
      this.placeContacts = res.placeContacts;
      this.places = res.places;
      this.addresses = res.addresses;
      this.contacts = res.contacts;
    });
  }

  addUpdatePlace(model) {
    return new Observable((sub) => {
      this.appSvc.Process.POST('place/cu', model).subscribe((res) => {
        this.getAllPlaces();
        sub.next(true);
      });
    });
  }

  addUpdateAddress(model) {
    return new Observable((sub) => {
      this.appSvc.Process.POST('address/cu', model).subscribe((res) => {
        this.getAllPlaces();
        sub.next(true);
      });
    });
  }

  addUpdateContact(model) {
    return new Observable((sub) => {
      this.appSvc.Process.POST('contact/cu', model).subscribe((res) => {
        this.getAllPlaces();
        sub.next(true);
      });
    });
  }

  deletePlace(personPlaceModel) {
    return new Observable((sub) => {
      this.appSvc.Process.POST('place/del', personPlaceModel).subscribe((res) => {
        this.getAllPlaces();
        sub.next(true);
      });
    });
  }

  deleteAddress(placeAddressModel) {
    return new Observable((sub) => {
      this.appSvc.Process.POST('address/del', placeAddressModel).subscribe((res) => {
        this.getAllPlaces();
        sub.next(true);
      });
    });
  }
  deleteContact(placeContactModel) {
    return new Observable((sub) => {
      this.appSvc.Process.POST('contact/del', placeContactModel).subscribe((res) => {
        this.getAllPlaces();
        sub.next(true);
      });
    });
  }
}
