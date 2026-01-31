import { Component, OnInit } from '@angular/core';
import { ProductDataService } from 'src/app/services/data-services/product-data.service';
import { SrvReqDataService } from 'src/app/services/data-services/srvreq-data.service';

@Component({
  selector: 'app-service-history',
  templateUrl: './service-history.component.html',
  styleUrls: ['./service-history.component.scss'],
})
export class ServiceHistoryComponent implements OnInit {
  showAddPanel = false;
  constructor(public prodSvc: ProductDataService, public srvReqData: SrvReqDataService) { }

  ngOnInit(): void {
    this.getList();
  }

  getList() {
    this.srvReqData.getAllSrvReqsAsync().subscribe(res => {
      this.srvReqData.getAllSurvey();
    });
  }
}
