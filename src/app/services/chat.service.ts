import { ElementRef, EventEmitter, Injectable, Output } from '@angular/core';
import { Observable } from 'rxjs';
import { CoreDataService } from './bwfm/core-data.service';


@Injectable({
  providedIn: 'root',
})
export class ChatService {
  currChat = null;

  get getList() {
    return {
      cust: this.coreSvc.process.POST(`chat-get-list-cust`),
      engg: this.coreSvc.process.POST(`chat-get-list-engg`),
    }
  }

  constructor(public coreSvc: CoreDataService) {
  }

  loadChatWithEngg = (enggId) => this.coreSvc.process.POST(`chat-get-or-create/E1DS/${enggId}`)
  loadChatWithDisp = () => this.coreSvc.process.POST(`chat-get-or-create/C1DS/C`)
  saveMsgs = (chat, msgList) => this.coreSvc.process.POST(`send-msg/${chat._id}`, { msgList });
}
