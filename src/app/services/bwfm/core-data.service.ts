import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

/**
 * core class for all http communications
 */
@Injectable({
  providedIn: 'root',
})
export class CoreDataService {
  baseUrl: string;
  constructor(private router: Router, private http: HttpClient) {
    this.baseUrl = environment.apiBase;
  }

  processReq(reqObj) {
    // console.log('reqObj=', reqObj);
    return new Observable((observer) => {
      reqObj.subscribe(
        (res: any) => {
          // console.log('res@coredata=', res);
          if (res.code === 200) {
            observer.next(res.data);
          } else {
            // console.log('came with error');
            if (typeof res.data === 'string') {
              if (res.data.includes('JWT token has expired')) {
                this.router.navigateByUrl('/login');
              }
              observer.error(res);
            } else {
              observer.error(res);
            }
          }
        },
        (err) => {
          console.log('err@coredata');
          // const myErr = err.error
          //   ? err
          //   : {
          //       error: { msg: err.message },
          //     };
          observer.error(err);
        }
      );
    });
  }

  get process() {
    return {
      GET: (url) => {
        return this.processReq(this.http.get(`${this.baseUrl}/${url}/`));
      },
      POST: (url, data = {}) => {
        return this.processReq(this.http.post(`${this.baseUrl}/${url}/`, data));
      },
      DELETE: (url) => {
        return this.processReq(this.http.delete(`${this.baseUrl}/${url}/`));
      },
    };
  }
}
