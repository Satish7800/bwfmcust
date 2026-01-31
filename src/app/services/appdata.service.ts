import { AppService } from 'src/app/services/app.service';
import { EventEmitter, Injectable, Output } from '@angular/core';
import { PopupService } from './popup.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AppDataService {
  productFamilies = null;
  productNames = null;
  brands = null;
  countries = null;
  allStates = null;
  statesByCountry = null;
  parts = null;
  models = null;
  reqTpls: any;

  constructor(private appSvc: AppService, public PopSvc: PopupService) { }

  getAllDdl() {
    this.appSvc.Process.POST(`get-all-ddl`).subscribe((res: any) => {
      // console.log('res=', res);
      this.productFamilies = res.productFamilies;
      this.productNames = res.productNames;
      this.brands = res.brands;
      this.countries = res.countries;
      this.allStates = res.allStates;
      this.statesByCountry = res.statesByCountry;
      this.reqTpls = res.reqTpls;
    });
  }

  getParts(pFamily, pName) {
    const model = { pFamily, pName };
    return new Observable((sub) => {
      this.appSvc.Process.POST(`get-parts`, model).subscribe((res: any) => {
        // console.log('res=', res);
        this.parts = res;
        sub.next(res);
      });
    });
  }

  getModels(pFamily, pName) {
    const model = { pFamily, pName };
    return new Observable((sub) => {
      this.appSvc.Process.POST(`get-models`, model).subscribe((res: any) => {
        // console.log('res=', res);
        this.models = res;
        sub.next(res);
      });
    });
  }
}
