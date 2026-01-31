import { EventEmitter, Injectable, Output } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { PopupService } from './popup.service';
import { of } from 'rxjs';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { CoreDataService } from './bwfm/core-data.service';

@Injectable({
  providedIn: 'root',
})
export class AppService {
  @Output() objPicked: EventEmitter<any> = new EventEmitter<any>();
  baseUrl = '';
  PickLabel = {
    Contact: '@@firstName @@lastName (@@idAlias)',
    Location: '@@location (@@locationType)',
    Manufacture: '@@idAlias (@@idAlias)',
    Part: '@@idAlias (@@partType)',
    Product: '@@idAlias (@@name)',
    Model: '@@idAlias (@@name)',
    Place: '@@placeName (@@whosPlace)',
  };

  constructor(private http: HttpClient, public PopSvc: PopupService, private router: Router, private location: Location, public coreData: CoreDataService) {
    this.baseUrl = environment.apiBase;
  }

  get WhatsAppNumber() {
    return environment.whatsapp;
  }

  public responseCache = new Map();

  getCleanStr(str) {
    return str
      .split(/\s/)
      .filter((x) => x.length > 0)
      .map((y) => y[0].toUpperCase() + y.substr(1).toLowerCase())
      .join(' ');
  }

  /**
   * Main data managers on core entities
   */
  get DataMgr() {
    return {
      Place: this.getDataMgr('place'),
      Address: this.getDataMgr('address'),
      Contact: this.getDataMgr('contact'),
      Product: this.getDataMgr('product'),
    };
  }

  /**
   * to manage the meta data about particular object
   */
  get DataMgrMeta() {
    return {
      ReqTemplate: {
        Attachment: this.getDataMgrMeta('req-tmpl-attachment'),
        Notes: this.getDataMgrMeta('req-tmpl-notes'),
      },
    };
  }

  /**
   * Direct request processing
   */
  get Process() {
    return {
      GET: (url) => {
        return this.coreData.processReq(this.http.get(`${this.baseUrl}/${url}/`));
      },
      POST: (url, data = {}) => {
        return this.coreData.processReq(this.http.post(`${this.baseUrl}/${url}/`, data));
      },
      DELETE: (url) => {
        return this.coreData.processReq(this.http.delete(`${this.baseUrl}/${url}/`));
      },
    };
  }

  /**
   * get the observer for request
   * @param path path of the endpoint
   */
  private getDataMgrMeta(path) {
    return {
      create: (model) => {
        return this.coreData.processReq(this.http.post(`${this.baseUrl}/${path}/`, model));
      },
      getNew: (query) => {
        return this.coreData.processReq(this.http.post(`${this.baseUrl}/${path}/`, query));
      },
      delete: (id) => {
        return this.coreData.processReq(this.http.delete(`${this.baseUrl}/${path}/${id}`));
      },
      update: (id, itm) => {
        return this.coreData.processReq(this.http.post(`${this.baseUrl}/${path}/${id}`, itm));
      },
      get: (id) => {
        return this.coreData.processReq(this.http.get(`${this.baseUrl}/${path}/${id}`));
      },
      getAll: (query) => {
        return this.coreData.processReq(
          this.http.post(`${this.baseUrl}/${path}/find-ex`, {
            query: JSON.stringify(query),
          })
        );
      },
      find: (model) => {
        return this.coreData.processReq(
          this.http.post(`${this.baseUrl}/${path}/find-ex`, {
            query: JSON.stringify(model),
          })
        );
      },
      createOrUpdate: (model) => {
        return this.coreData.processReq(this.http.post(`${this.baseUrl}/${path}/cu`, model));
      },
    };
  }

  /**
   * get the data for particular end point
   * @param tableName name of the table
   */
  private getDataMgr(tableName) {
    return {
      find: (model) => {
        return this.coreData.processReq(
          this.http.post(`${this.baseUrl}/${tableName}/find-ex`, {
            query: JSON.stringify(model),
          })
        );
      },
      getAll: (forceRefresh = false) => {
        return this.coreData.processReq(this.http.get(`${this.baseUrl}/${tableName}`));
        // const url = `${this.baseUrl}/${tableName}/`;
        // if (!forceRefresh) {
        //   const getFromCache = this.responseCache.get(url);
        //   if (getFromCache) {
        //     return of(getFromCache);
        //   }
        // }
        // const response = this.coreData.processReq(this.http.get(url));
        // response.subscribe((data) => this.responseCache.set(url, data));
        // return response;
      },
      getById: (id) => {
        return this.coreData.processReq(this.http.get(`${this.baseUrl}/${tableName}/${id}`));
      },
      createOrUpdate: (model) => {
        return this.coreData.processReq(this.http.post(`${this.baseUrl}/${tableName}/cu`, model));
      },
      create: (model) => {
        return this.coreData.processReq(this.http.post(`${this.baseUrl}/${tableName}/`, model));
      },
      update: (id, model) => {
        return this.coreData.processReq(this.http.post(`${this.baseUrl}/${tableName}/${id}`, model));
      },
      delete: (id) => {
        return this.coreData.processReq(this.http.delete(`${this.baseUrl}/${tableName}/${id}`));
      },
      getNew: (query) => {
        return this.coreData.processReq(this.http.post(`${this.baseUrl}/${tableName}/`, query));
      },
    };
  }

  //navigation
  goToItems(path, paramsObj) {
    this.router.navigate([path], { queryParams: paramsObj });
  }

  goBack() {
    this.location.back();
  }

  navTo(path, paramsObj = null) {
    this.router.navigate([path], { queryParams: paramsObj });
  }

  reloadPage() {
    window.location.reload();
  }

  reloadRoute() {
    const currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }

  uploadImage(image: File) {
    const formData = new FormData();
    formData.append('file1', image);
    // return this.Process.POST(`upload`, formData);
    return this.http.post(`${this.baseUrl}/upload-img`, formData);
  }
}
