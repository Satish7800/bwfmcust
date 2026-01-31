import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { AppService } from 'src/app/services/app.service';
import { AppDataService } from 'src/app/services/appdata.service';
import { BwfmService } from 'src/app/services/bwfm/bwfm.service';
import { PlaceDataService } from 'src/app/services/data-services/place-data.service';
import { ProductDataService } from 'src/app/services/data-services/product-data.service';
import { ProductFormComponent } from '../components/product-form/product-form.component';
import { AuthService } from 'src/app/services/bwfm/auth.service';
import { PopupService } from 'src/app/services/popup.service';

@Component({
	selector: 'app-my-products',
	templateUrl: './my-products.component.html',
	styleUrls: ['./my-products.component.scss']
})
export class MyProductsComponent implements OnInit {
	showAddPanel = false;
	@ViewChild('prodForm') prodForm: ProductFormComponent;
	allProd: unknown;

	constructor(
		public authSvc: AuthService,
		public prodSvc: ProductDataService,
		public pdSvc: PlaceDataService,
		public appSvc: AppService,
		public bwfm: BwfmService,
		private router: Router,
		private popSvc: PopupService
	) {}

	showNewProd() {
		this.showAddPanel = true;
		setTimeout(() => {
			// this.prodForm.resetForm();
		}, 0);
	}

	showEditProd(prodItem) {
		this.showAddPanel = true;
		setTimeout(() => {
			this.prodForm.setValue(prodItem);
		}, 0);
	}

	deleteProd(prodItem) {
		this.appSvc.PopSvc.confirmDlg('Are you sure you want to delete?').subscribe((isYes) => {
			if (isYes) {
				// console.log('aItem=', aItem);
				this.prodSvc.deleteProduct(prodItem).subscribe((res) => {
					this.prodSvc.getAllProds();
					this.onCancel();
				});
			}
		});
	}

	ngOnInit(): void {
		// this.getList();
		this.getProdList();
	}

	getProdList() {
		this.pdSvc.getAllPlaces();
		this.prodSvc.getAllProds();
		// this.prodSvc.getProdListToRegister();
	}

	getList() {
		this.pdSvc.getAllPlaces();
		this.prodSvc.getAllProds();
	}

	onDone(res) {
		if (res.added.length > 0) {
			this.showAddPanel = false;
			this.prodSvc.getAllProds();
		} else {
			this.appSvc.PopSvc.showMsg(`Could not add product with serial no = ${res.notAdded[0]}`);
		}
	}

	onCancel() {
		this.showAddPanel = false;
		// this.prodForm.resetForm();
	}

	raiseWarrantyClaim(custProd, isPart = true) {
		this.appSvc.PopSvc.confirmDlg(
			`Are you sure you want to raise warranty claim ? Once a valid claim is raised and approved, you will be notified and appropriate information will be shared.`
		).subscribe((res) => {
			if (res) {
				this.prodSvc.apiRaiseWarrantClaim(custProd).subscribe({
					next: (res) => {
						this.prodSvc.getAllProds();
						this.popSvc.showMsg(
							`Warranty claim is raised successfully. You will be notified once the claim is approved.`
						);
					},
					error: (err) => {
						this.popSvc.showMsg(err.data);
					}
				});
			}
		});
	}

	newSrvReq(custProd) {
		this.appSvc.PopSvc.newReqDlg(custProd).subscribe((res) => {
			if (res) {
				this.appSvc.PopSvc.showMsg('Service request created successfully.');
			}
		});
	}
}
