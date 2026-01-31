import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AppService } from '../app.service';
import { Observable } from 'rxjs';
import { AuthService } from '../bwfm/auth.service';

@Injectable({
	providedIn: 'root'
})
export class ProductDataService {
	custProds = null;
	prods = null;
	allProdToRegister: [];
	brandsToRegister: any[];
	namesToRegister: any[];
	modelsToRegister: any[];
	productFamilyToRegister: any[];

	apiGetAllProds = () => this.appSvc.Process.POST(`get-prod-catalog`);
	apiRaiseWarrantClaim = (prod) => this.appSvc.Process.POST(`raise-warrant-claim`, prod);
	apiRegisterProd = (model) => this.appSvc.Process.POST(`register-cust-product`, { model });

	get hasProducts() {
		return this.custProds && this.custProds.length !== 0;
	}

	get prodCount() {
		if (this.custProds) {
			return this.custProds.length;
		}
		return 0;
	}

	constructor(private http: HttpClient, private appSvc: AppService, private authSvc: AuthService) {}

	getProdsByPlaceId(placeId) {
		const filteredProds = this.custProds.filter((t) => t.placeId === placeId);
		return filteredProds;
	}

	getProdById(prodId) {
		return this.prods.find((t) => t._id === prodId);
	}

	getAllProds() {
		let custId = this.authSvc.User._id;
		this.appSvc.Process.POST(`get-prods-from-cust-install-base/${custId}`).subscribe((res: any) => {
			this.custProds = res;
		});
	}

	getProdListToRegister() {
		this.appSvc.Process.POST(`get-all-prod`).subscribe((res) => {
			// console.log('MSG 021304: res=', res);
			this.allProdToRegister = res as any;
			this.brandsToRegister = this.allProdToRegister.map((t) => {
				return (t as any).brand;
			});
			this.namesToRegister = this.allProdToRegister.map((t) => {
				return (t as any).name;
			});
			this.modelsToRegister = this.allProdToRegister.map((t) => {
				return (t as any).modelIdLabel;
			});
			this.productFamilyToRegister = this.allProdToRegister.map((t) => {
				return (t as any).productFamily;
			});
			this.productFamilyToRegister = [...new Set(this.productFamilyToRegister)];
			this.brandsToRegister = [...new Set(this.brandsToRegister)];
			this.modelsToRegister = [...new Set(this.modelsToRegister)];
			this.namesToRegister = [...new Set(this.namesToRegister)];
		});
	}

	getProdByPFamily(pFamily) {
		if (pFamily) {
			return this.allProdToRegister.filter((t) => (t as any).productFamily === pFamily);
		} else {
			return this.allProdToRegister;
		}
	}

	saveOrUpdate(model) {
		return new Observable((sub) => {
			this.appSvc.Process.POST(`product/cu`, model).subscribe((res: any) => {
				sub.next(res);
			});
		});
	}

	registerProd(model) {
		return new Observable((sub) => {
			this.appSvc.Process.POST(`register-prod`, model).subscribe((res: any) => {
				sub.next(res);
			});
		});
	}

	deleteProduct(model) {
		return new Observable((sub) => {
			this.appSvc.Process.POST('product/del', model).subscribe((res) => {
				this.getAllProds();
				sub.next(true);
			});
		});
	}
}
