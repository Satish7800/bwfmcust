import { Component, Input, OnInit } from '@angular/core';
import { AppService } from 'src/app/services/app.service';

@Component({
	selector: 'app-item-srv-req',
	templateUrl: './item-srv-req.component.html',
	styleUrls: ['./item-srv-req.component.scss']
})
export class ItemSrvReqComponent implements OnInit {
	@Input() item = null;
	@Input() sm = false;
	@Input() showTaskToEngg = true;
	@Input() showTaskToSupport = true;

	constructor(public appSvc: AppService) {}

	ngOnInit(): void {}

	talkToSupport() {
		this.appSvc.navTo(`home/chat-with-dispatcher`);
	}
	talkToEngg() {}

	openSurvey(survey) {}
}
