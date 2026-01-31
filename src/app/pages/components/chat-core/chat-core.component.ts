import { Component, ElementRef, Input, NgZone, OnInit, ViewChild } from '@angular/core';
import { AppService } from 'src/app/services/app.service';
import { AuthService } from 'src/app/services/bwfm/auth.service';
import { ChatService } from 'src/app/services/chat.service';

@Component({
	selector: 'app-chat-core',
	templateUrl: './chat-core.component.html',
	styles: []
})
export class ChatCoreComponent implements OnInit {
	@ViewChild('content') content: ElementRef;

	@Input() title = 'title';
	@Input() sub = 'sub title';
	@Input() chatingWith = null;
	@Input() chat = null;
	@Input() msgList = [];
	@Input() myId = '';
	@Input() myName = '';
	@Input() msgListDelta = [];

	txtMsg = '';
	// msgList = [
	//   { fromId: this.myId, fromLabel: this.myName, sentAt: new Date(), body: 'hello santosh' },
	//   { fromId: '', fromLabel: 'Santy', sentAt: new Date(), body: 'haan bolo' },
	//   { fromId: this.myId, fromLabel: this.myName, sentAt: new Date(), body: 'kyaa bolu' },
	//   { fromId: '', fromLabel: 'Santy', sentAt: new Date(), body: 'kuch nahee' },
	// ];
	constructor(
		public ngZone: NgZone,
		public appSvc: AppService,
		public chatSvc: ChatService,
		public authSvc: AuthService
	) {}

	ngOnInit(): void {
		this.myId = this.authSvc.User._id;
		this.myName = `${this.authSvc.User.firstName} ${this.authSvc.User.lastName}`;
	}

	sendMsg() {
		let newMsg = {
			fromId: this.myId,
			fromLabel: this.myName,
			body: this.txtMsg,
			sentAt: new Date()
		};
		this.msgList.push(newMsg);
		this.msgListDelta.push(newMsg);
		this.txtMsg = '';
		this.scrollToBottom();
		this.saveMsgs();
	}

	// needs to be optimized
	saveMsgs() {
		// get msg delta
		// const intersection = this.msgList.filter(element => array2.includes(element));
		this.chatSvc.saveMsgs(this.chat, this.msgListDelta).subscribe((res) => {
			this.msgList = res as [];
			this.msgListDelta = [];
		});
	}

	scrollToBottom() {
		this.ngZone.run(() => {
			setTimeout(() => {
				this.content.nativeElement.scrollTop = this.content.nativeElement.scrollHeight;
			});
		});
	}

	loadChat(usr) {
		this.chatingWith = usr;
		// get chat for this user
	}
}
