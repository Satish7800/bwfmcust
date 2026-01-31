import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl } from '@angular/forms';
import { AppService } from 'src/app/services/app.service';
import { AppDataService } from 'src/app/services/appdata.service';
import { BwfmService } from 'src/app/services/bwfm/bwfm.service';
import { PlaceDataService } from 'src/app/services/data-services/place-data.service';
import { ProductDataService } from 'src/app/services/data-services/product-data.service';
import { PopupService } from 'src/app/services/popup.service';

@Component({
	selector: 'app-product-form-new',
	templateUrl: './product-form-new.component.html',
	styles: []
})
export class ProductFormNewComponent implements OnInit {
	frmObj: any;
	@Input() prodModel = null;
	@Input() isUpdate = false;
	@Output() evtDone: EventEmitter<any> = new EventEmitter<any>();
	@Output() evtCancel: EventEmitter<any> = new EventEmitter<any>();
	uploadedImage = null;
	constructor(
    public popSvc: PopupService,
		public prodSvc: ProductDataService,
		public appData: AppDataService,
		public pdSvc: PlaceDataService,
		public appSvc: AppService,
		public bwfm: BwfmService
	) {}

	ngOnInit(): void {
		this.frmObj = {
			place: new FormControl(''),
			// productFamily: new FormControl(''),
			product: new FormControl(''),
			serialNo: new FormControl('')
			// purshcaseDate: new FormControl()
		};
		this.bwfm.FrmSvc.init(this.frmObj);
		// get all prod for list
		this.prodSvc.getProdListToRegister();
		this.prodMgr.init();
	}

	prodMgr = {
		prodList: [],
		init: () => {
			this.prodMgr.getAllProds();
		},
		getAllProds: () => {
			this.prodSvc.apiGetAllProds().subscribe((res: any) => {
				this.prodMgr.prodList = res;
			});
		},
		registerProd: () => {
			let model = this.bwfm.FrmSvc.value;
			if (!model.place._id) {
				this.popSvc.showMsg('Please select the place where you have this product.');
				return;
			}
			if (!model.product._id) {
				this.popSvc.showMsg(`Please select product.`);
				return;
			}
			if (!model.serialNo) {
				this.popSvc.showMsg(`Please enter correct serial number.`);
				return;
			}
			this.prodSvc.apiRegisterProd(model).subscribe((res: any) => {
        this.evtDone.emit(res);
			});
		}
	};

	get prodByFamily(): any {
		let pFamily = this.bwfm.FrmSvc.getCtrl('productFamily').value;
		return this.prodSvc.getProdByPFamily(pFamily);
	}

	onFileChanged(event) {
		// onFileChanged(event) {
		console.log('event=', event);
		const selectedFile = event.target.files[0];
		this.appSvc.uploadImage(selectedFile).subscribe((res: any) => {
			this.uploadedImage = res.data;
		});
	}

	saveOrUpdate() {
		console.log('this.bwfm.FrmSvc.value=', this.bwfm.FrmSvc.value);
		const model = this.bwfm.FrmSvc.value;
		if (this.uploadedImage) {
			model.img = {};
			model.img.attachmentId = this.uploadedImage._id;
			model.img.attachmentIdAlias = this.uploadedImage._id;
			model.img.attachmentIdLabel = this.uploadedImage.name;
			model.img.imageUrl = this.uploadedImage.s3Url;
		}
		this.prodSvc.registerProd(model).subscribe((res) => {
			this.evtDone.emit({ err: false, msg: 'Product registered successfully !' });
		});
	}

	calcelOp() {
		this.resetForm();
		this.evtCancel.emit();
	}

	resetForm() {
		this.isUpdate = false;
		this.prodModel = null;
		this.bwfm.FrmSvc.reset();
	}
}
