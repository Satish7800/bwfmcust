import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
	selector: 'app-item-product',
	templateUrl: './item-product.component.html',
	styleUrls: ['./item-product.component.scss']
})
export class ItemProductComponent implements OnInit {
	@Input() item = null;
	@Input() sm = false;
	constructor() {}
	@Output() raiseClaimProd: EventEmitter<any> = new EventEmitter<any>();
	@Output() raiseClaimPart: EventEmitter<any> = new EventEmitter<any>();

	ngOnInit(): void {}
}
