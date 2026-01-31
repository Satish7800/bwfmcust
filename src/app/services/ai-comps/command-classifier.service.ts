import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CommandClassifierService {
  // baseUrl = `http://192.168.1.49:3001`;
  baseUrl = environment.pyurl;
  constructor(private http: HttpClient) {}

  sendCmdOld(cmd) {
    return new Observable((sub) => {
      this.http.post(`${this.baseUrl}/say`, { que: cmd }).subscribe((res) => {
        sub.next(res);
      });
    });
  }

  sendCmd(cmd) {
    return new Observable((sub) => {
      let tmpCmd = cmd.trim().replace(/./g, '');
      console.log('tmpCmd=', tmpCmd);
      if (tmpCmd) {
        this.http.post(`${this.baseUrl}/get-cmd`, { que: cmd }).subscribe((res) => {
          sub.next(res);
        });
      } else {
        console.log('Not sending anythong');
        sub.next({});
      }
    });
  }
}
