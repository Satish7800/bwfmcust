import { Component, Input, OnInit } from '@angular/core';
import { ChatService } from 'src/app/services/chat.service';

@Component({
  selector: 'app-chat-with-engineer',
  templateUrl: './chat-with-engineer.component.html',
  styles: [
  ]
})
export class ChatWithEngineerComponent implements OnInit {
  @Input() title = "title";
  @Input() sub = "sub title";
  @Input() enggId = '';

  chat: unknown;
  msgList: any;

  constructor(public chatSvc: ChatService) { }

  ngOnInit(): void {
    // get chat
    this.loadChat();
  }

  refresh() {
    this.loadChat();
  }

  loadChat() {
    this.chatSvc.loadChatWithEngg(this.enggId).subscribe(res => {
      console.log('MSG 125341: loadChatWithDisp, chat=', res);
      this.chat = res;
      this.msgList = (res as any).msgList;
    });
  }

}
