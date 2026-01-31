import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AppService } from '../app.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SrvReqDataService {
  srvRequests = null;
  srvRequestsOpen: any;
  srvRequestsClosed: any;

  get hasReqs() {
    return this.srvRequests && this.srvRequests.length !== 0;
  }

  get hasOpenReqs() {
    return this.openReqs.length >= 0;
  }

  get hasClosedReqs() {
    return this.closedReqs.length >= 0;
  }

  get openReqs() {
    if (this.hasReqs) {
      return this.srvRequests.filter((t) => t.status !== 'COMPLETE');
    }
    return [];
  }

  get closedReqs() {
    if (this.hasReqs) {
      return this.srvRequests.filter((t) => t.status === 'COMPLETE');
    }
    return [];
  }

  get countOpenReq() {
    return this.openReqs.length;
  }
  get countClosedReq() {
    return this.closedReqs.length;
  }

  constructor(private http: HttpClient, private appSvc: AppService) {
    // this.getAllPlaces();
  }

  getAllSrvReqs() {
    this.appSvc.Process.POST(`get-my-srv-req`).subscribe((res: any) => {
      // console.log('res=', res);
      this.srvRequests = res.srvRequests;
      // if (res.srvRequests && res.srvRequests.length) {
      //   this.srvRequestsOpen = res.srvRequests.filter(t => t.status === 'COMPLETED');
      //   this.srvRequestsClosed = res.srvRequests.filter(t => t.status !== 'COMPLETED');
      // }
    });
  }

  getAllSrvReqsAsync() {
    return new Observable(sub => {
      this.appSvc.Process.POST(`get-my-srv-req`).subscribe((res: any) => {
        this.srvRequests = res.srvRequests;
        sub.next(true);
      });
    });
  }

  getAllSurvey() {
    this.closedReqs.map(t => {
      this.appSvc.Process.POST(`get-survey-by-req-id/${t._id}`).subscribe((res: any) => {
        // this.srvRequests = res.srvRequests;
        // console.log('MSG 081200: res=', res);
        t.survey = res;
      });
    });
  }

  saveReq(model) {
    return new Observable((sub) => {
      this.appSvc.Process.POST(`srv-req/cu`, model).subscribe((res: any) => {
        // console.log('res=', res);
        sub.next(res);
      });
    });
  }
}
