import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CoreDataService } from './core-data.service';

/**
 * core class for all authentication needs
 */
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private userData: any; // Save logged in user data
  private saveInSession = false;
  private baseUrl = '';
  public authError = '';

  constructor(private router: Router, private coreData: CoreDataService, private http: HttpClient) {
    this.baseUrl = environment.apiBase;
  }

  //#region Properties
  /* -------------------------------------------------------------------------- */
  /**
   * checks if user is logged in
   */
  get IsLoggedIn(): boolean {
    const user = this.User;
    return user !== null;
  }

  /**
   * return the database key id
   */
  get MyInternalId() {
    // console.log('this.User=', this.User);
    return this.User.id;
  }

  /**
   * return the mig user id sequence
   */
  get MyId() {
    return '';
  }

  get MyRole() {
    return 0;
  }

  /**
   * checks if the profile pic is present in the profile
   */
  get HasProfilePic(): boolean {
    if (this.User) {
      return this.User.profilePic !== '';
    }
    return false;
  }

  /**
   * gets the intials santosh kumar = SK
   */
  get Initials(): string {
    const f = this.User.firstName.trim().length > 1 ? this.User.firstName.trim()[0] : '';
    const l = this.User.lastName ? this.User.lastName.trim().length > 1 ? this.User.lastName.trim()[0] : '' : '';
    return `${f}${l}`.toUpperCase();
  }

  get FullName() {
    const f = this.User.firstName.trim().length > 1 ? this.User.firstName.trim() : '';
    const l = this.User.lastName ? this.User.lastName.trim().length > 1 ? this.User.lastName.trim() : '' : '';
    return `${f} ${l}`.toUpperCase();
  }

  get UserName() {
    return this.User.userName.trim();
  }

  /**
   * get current toekn
   */
  get Token() {
    return JSON.parse(sessionStorage.getItem('token')) || JSON.parse(localStorage.getItem('token'));
  }

  /**
   * logged in useer
   */
  get User(): any {
    return JSON.parse(sessionStorage.getItem('user')) || JSON.parse(localStorage.getItem('user'));
  }

  /**
   * get current orgination
   */
  get Orgn(): any {
    let orgn = sessionStorage.getItem('orgn') || localStorage.getItem('orgn');
    if (orgn === 'undefined') {
      orgn = 'false';
    }
    return JSON.parse(orgn);
  }
  /* -------------------------------------------------------------------------- */
  //#endregion

  updateProfileUrl(url) {
    const userId = this.User.id;
    const user = this.User;
    user.profilePic = url;
    this.saveUserInfo(user);
    return this.coreData.processReq(this.http.post(`${this.baseUrl}/user/${userId}`, { profilePic: url }));
  }

  saveUserInfo(userInfo) {
    if (this.saveInSession) {
      sessionStorage.setItem('user', JSON.stringify(userInfo));
    } else {
      localStorage.setItem('user', JSON.stringify(userInfo));
    }
  }

  register(model) {
    console.log('model=', model);
    const url = `${this.baseUrl}/register`;
    return new Observable((observer) => {
      this.coreData.processReq(this.http.post(url, model)).subscribe(
        (res: any) => {
          // console.log('res=', res);
          // this.saveToken(res.accessToken);
          // this.saveUserInfo(res.user);
          // this.saveOrgnInfo(res.orgn);
          observer.next(true);
        },
        (err) => {
          console.log('err=', err);
          this.authError = err.data ? `${err.msg}::${err.data}` : 'Server Error';
          observer.error(false);
        }
      );
    });
  }

  saveOrgnInfo(orgnInfo) {
    if (this.saveInSession) {
      sessionStorage.setItem('orgn', JSON.stringify(orgnInfo));
    } else {
      localStorage.setItem('orgn', JSON.stringify(orgnInfo));
    }
  }

  saveToken(token) {
    if (this.saveInSession) {
      sessionStorage.setItem('token', token);
    } else {
      localStorage.setItem('token', token);
    }
  }

  signInWithUserId(model): Observable<any> {
    this.cleanUp();
    let url = `${this.baseUrl}/login-email`;
    if (model.userid.indexOf('@') < 0) {
      url = `${this.baseUrl}/login-phone`;
    }
    return new Observable((observer) => {
      this.coreData.processReq(this.http.post(url, model)).subscribe(
        (res: any) => {
          // console.log('res=', res);
          this.saveToken(res.accessToken);
          this.saveUserInfo(res.user);
          this.saveOrgnInfo(res.orgn);
          observer.next(true);
        },
        (err) => {
          console.log('err=', err);
          this.authError = err.data ? `${err.msg}::${err.data}` : 'Server Error';
          observer.error(err);
        }
      );
    });
  }

  createNew(model): Observable<any> {
    return new Observable((observer) => {
      console.log('createNew');
      this.coreData.processReq(this.http.post(`${this.baseUrl}/signup`, model)).subscribe((res: any) => {
        observer.next(true);
      });
    });
  }

  update(id, model): Observable<any> {
    return new Observable((observer) => {
      console.log('update');
      this.coreData.processReq(this.http.put(`${this.baseUrl}/user/${id}`, model)).subscribe((res: any) => {
        observer.next(true);
      });
    });
  }

  deleteUser(id): Observable<any> {
    return new Observable((observer) => {
      console.log('deleteUser');
      this.coreData.processReq(this.http.delete(`${this.baseUrl}/user/${id}`)).subscribe((res: any) => {
        observer.next(true);
      });
    });
  }

  cleanUp() {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('orgn');
    sessionStorage.removeItem('user');
    sessionStorage.removeItem('orgn');
    sessionStorage.removeItem('token');
  }

  signOut() {
    const model = this.User;
    this.cleanUp();
    this.router.navigate(['login']);
    // this.coreData.processReq(this.http.post(`${this.baseUrl}/logout`, model)).subscribe((res) => {
    //   this.router.navigate(['login']);
    // });
  }
}
