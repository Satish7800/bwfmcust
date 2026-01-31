import { AppService } from 'src/app/services/app.service';
import { Component, OnInit } from '@angular/core';
import { ProductDataService } from 'src/app/services/data-services/product-data.service';
import { PlaceDataService } from 'src/app/services/data-services/place-data.service';
import { BwfmService } from 'src/app/services/bwfm/bwfm.service';
import { SrvReqDataService } from 'src/app/services/data-services/srvreq-data.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  constructor(
    public srvReqData: SrvReqDataService,
    public prodSvc: ProductDataService,
    public pdSvc: PlaceDataService,
    public appSvc: AppService,
    public bwfm: BwfmService
  ) { }

  ngOnInit(): void {
    this.getList();
  }

  chatWithSupport() {
    this.appSvc.navTo('home/chat-with-support');
  }

  getList() {
    this.srvReqData.getAllSrvReqs();
    this.prodSvc.getAllProds();
    this.pdSvc.getAllPlaces();
  }
}
