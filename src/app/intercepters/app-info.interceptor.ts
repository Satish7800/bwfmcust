import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';

@Injectable()
export class AppInfoInterceptor implements HttpInterceptor {
  constructor(private router: Router) {}

  // 'Content-Type': 'application/json',
  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const userToken = sessionStorage.getItem('token') || localStorage.getItem('token') || '';
    // if (userToken === '') {
    //   this.router.navigateByUrl('/login');
    // }
    const headerList = new HttpHeaders({
      'x-app-info': `cust`,
      'x-access-token': `${userToken}`,
      'x-orgn-id': `${environment.orgnId}`,
    });
    const modifiedReq = request.clone({
      headers: headerList,
    });
    return next.handle(modifiedReq);
  }
}
