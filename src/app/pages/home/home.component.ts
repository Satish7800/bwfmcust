import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatMenuTrigger } from '@angular/material/menu';
import { MatSidenav } from '@angular/material/sidenav';
import { AuthService } from 'src/app/services/bwfm/auth.service';
import { BwfmService } from 'src/app/services/bwfm/bwfm.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  @ViewChild('sidenav') sidenav: MatSidenav;
  sideHidden = false;

  menuItems = [
    { url: '/home/dashboard', icon: 'other_houses', title: 'Home', subTitle: 'Dashboard' },
    { url: '/home/service', icon: 'add_circle_outline', title: 'Service', subTitle: 'Service' },
    { url: '/home/my-products', icon: 'qr_code_scanner', title: 'My Products', subTitle: 'My Products' },
    { url: '/home/service-history', icon: 'list_alt', title: 'Service  History', subTitle: 'Service History' },
    { url: '/home/places', icon: 'business', title: 'Places', subTitle: 'Places' },
    { url: '/home/addresses', icon: 'place', title: 'Addresses', subTitle: 'Addresses' },
    { url: '/home/contacts', icon: 'person', title: 'Contacts', subTitle: 'Contacts' },
  ];

  menuItems1 = [
    { url: '/home/support', icon: 'help_outline', title: 'Support', subTitle: 'Help and Support' },
    { url: '/home/my-profile', icon: 'person_pin', title: 'My Profile', subTitle: 'My Profile' },
    { url: '/home/change-password', icon: 'password', title: 'Change Password', subTitle: 'Change Password' },
  ];

  closeSide() {
    this.sidenav.close();
    this.sideHidden = true;
  }
  openSide() {
    this.sidenav.open();
    this.sideHidden = false;
  }

  logOut() {
    this.bwfm.AuthSvc.signOut();
  }

  constructor(public dialog: MatDialog, public bwfm: BwfmService, public authSvc: AuthService) {}

  ngOnInit(): void {}

  openSpeaker() {
    // const dialogRef = this.dialog.open(DialogFromMenuExampleDialog, { restoreFocus: false });
    // dialogRef.afterClosed().subscribe(() => this.menuTriggerSpeaker.focus());
  }
  openNotif() {}
  openProfile() {}
}
