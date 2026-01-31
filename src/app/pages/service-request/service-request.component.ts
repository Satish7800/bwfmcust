import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AppService } from 'src/app/services/app.service';
import { BwfmService } from 'src/app/services/bwfm/bwfm.service';
import { PlaceDataService } from 'src/app/services/data-services/place-data.service';
import { ProductDataService } from 'src/app/services/data-services/product-data.service';
import { SrvReqDataService } from 'src/app/services/data-services/srvreq-data.service';
import { ServiceReqFormComponent } from '../components/service-req-form/service-req-form.component';
import { ServiceReqWoProdComponent } from '../components/service-req-wo-prod/service-req-wo-prod.component';

@Component({
  selector: 'app-service-request',
  templateUrl: './service-request.component.html',
  styleUrls: ['./service-request.component.scss'],
})
export class ServiceRequestComponent implements OnInit {
  @ViewChild('sForm') sForm: ServiceReqFormComponent;
  @ViewChild('cForm1') cForm1: ServiceReqWoProdComponent;
  showAddPanel = false;
  showAddPanelWoProd = false;
  selectedServiceReq = null;
  frmObj: any;

  constructor(
    public prodSvc: ProductDataService,
    public pdSvc: PlaceDataService,
    public appSvc: AppService,
    public bwfm: BwfmService,
    public srvReqData: SrvReqDataService,
    private router: Router
  ) { }

  showAddNewReq() {
    this.showAddPanel = true;
    this.showAddPanelWoProd = false;
    console.log('MSG 044043: =');
    // setTimeout(() => {
    //   this.sForm.setValue({});
    // }, 0);
  }

  showAddNewReqWoProd() {
    console.log('MSG 044037: =');
    this.showAddPanelWoProd = true;
    this.showAddPanel = false;
    // setTimeout(() => {
    //   this.sForm.setValue({});
    // }, 0);
  }

  addSerReq(sItem) { }

  ngOnInit(): void {
    this.getList();
  }

  getList() {
    this.prodSvc.getAllProds();
    this.pdSvc.getAllPlaces();
    this.srvReqData.getAllSrvReqs();
  }

  onDone(res) {
    if (!res.err) {
      this.srvReqData.getAllSrvReqs();
      this.showAddPanel = false;
      this.showAddPanelWoProd = false;
    }
  }

  onCancel() {
    this.showAddPanel = false;
    this.showAddPanelWoProd = false;
    this.sForm.resetForm();
  }
}
