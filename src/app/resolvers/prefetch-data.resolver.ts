import { AppService } from 'src/app/services/app.service';
import { Injectable } from '@angular/core';
import { Router, Resolve, RouterStateSnapshot, ActivatedRouteSnapshot } from '@angular/router';
import { Observable, of, observable, forkJoin } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PrefetchDataResolver implements Resolve<boolean> {
  constructor(public appSvc: AppService) {}
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> {
    return new Observable<boolean>((sub) => {
      sub.next(true);
      sub.complete();

      // forkJoin({
      //   gCode: this.appSvc.ddl.getAllFromServerAsync(),
      //   lCode: this.appSvc.lcode.getAllCodesAsync(),
      // }).subscribe((res) => {
      //   console.log('xxxxres=', res);
      //   sub.next(true);
      //   sub.complete();
      // });
    });
  }
}
