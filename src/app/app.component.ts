import { Component } from '@angular/core';
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router, RouterEvent } from '@angular/router';
import { AppService } from './services/app.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'bwfmadmin';
  loading = false;

  constructor(private appSvc: AppService, private router: Router) {
    this.initApp();
    this.router.events.subscribe((e) => {});
  }

  navigationInterceptor(event: any): void {
    if (event instanceof NavigationStart) {
      this.loading = true;
    }
    if (event instanceof NavigationEnd) {
      this.loading = false;
    }

    // Set loading state to false in both of the below events to hide the spinner in case a request fails
    if (event instanceof NavigationCancel) {
      this.loading = false;
    }
    if (event instanceof NavigationError) {
      this.loading = false;
    }
  }

  initApp() {
    console.log('calling init app');
    // this.appSvc.ddl.getAllFromServer();
    // this.appSvc.lcode.getAllCodes();
    // this.appSvc.ddl.getAllCodesFromServer();
    // await this.appSvc.lcode.getAllCodesSync();
  }
}
