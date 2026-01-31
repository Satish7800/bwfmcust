import { ElementRef, EventEmitter, Injectable, Output } from '@angular/core';
import { Observable } from 'rxjs';
import { CoreDataService } from './bwfm/core-data.service';


@Injectable({
  providedIn: 'root',
})
export class SyncService {
  @Output() gotNewMsg: EventEmitter<any> = new EventEmitter<any>();
  @Output() gotNewNotif: EventEmitter<any> = new EventEmitter<any>();
  @Output() gotNewChatNotif: EventEmitter<any> = new EventEmitter<any>();
  notifs = null;
  currTimeout = null;
  refreshRate = 10000;
  chatNotifs = [];
  chatNotifsCount = null;

  // refreshRate = 3000;
  constructor(public coreSvc: CoreDataService) {
    this.start(true);
  }


  extractChatNotifs() {
    if (this.notifs.chatNotifs && this.notifs.chatNotifs.length > 0) {
      this.chatNotifs = this.notifs.chatNotifs;
      let totalMsgs = 0;
      this.chatNotifs.map(t => totalMsgs += t.count)
      this.chatNotifsCount = totalMsgs;
      this.gotNewChatNotif.emit(this.notifs.chatNotifs);
    }
  }

  stop() {
    if (this.currTimeout) {
      clearTimeout(this.currTimeout);
    }
  }

  start(syncNow = false) {
    if (this.currTimeout) {
      clearTimeout(this.currTimeout);
    }
    if (syncNow) {
      this.doSync();
    }
    this.currTimeout = setTimeout(() => {
      this.start(true);
    }, this.refreshRate);
  }

  doSync() {
    console.log('MSG 213247: Calling sync now');
    this.coreSvc.process.GET('disp-sync-now').subscribe(res => {
      // console.log('MSG 115010: =', res);
      this.notifs = res as any;
      if (this.notifs.chatNotifs && this.notifs.chatNotifs.length > 0) {
        this.extractChatNotifs();
        this.gotNewChatNotif.emit(this.notifs.chatNotifs);
      }
    });
  }
}
