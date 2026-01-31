import { Component, Input, OnInit } from '@angular/core';
import { AppService } from 'src/app/services/app.service';

@Component({
  selector: 'app-chat-core-chat-header',
  templateUrl: './chat-core-chat-header.component.html',
  styles: [
  ]
})
export class ChatCoreChatHeaderComponent implements OnInit {
  @Input() user = null;
  initials = '';
  constructor(public appSvc: AppService) { }

  ngOnInit(): void {
  }

  refresh() { }


}
