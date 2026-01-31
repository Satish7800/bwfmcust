import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl } from '@angular/forms';
import { AppService } from 'src/app/services/app.service';
import { AppDataService } from 'src/app/services/appdata.service';
import { BwfmService } from 'src/app/services/bwfm/bwfm.service';
import { PlaceDataService } from 'src/app/services/data-services/place-data.service';
import { ProductDataService } from 'src/app/services/data-services/product-data.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss'],
})
export class ProductFormComponent implements OnInit {
  frmObj: any;
  @Input() prodModel = null;
  @Input() isUpdate = false;
  @Output() evtDone: EventEmitter<any> = new EventEmitter<any>();
  @Output() evtCancel: EventEmitter<any> = new EventEmitter<any>();
  filteredPNames = null;
  uploadedImage = null;

  constructor(
    public prodSvc: ProductDataService,
    public appData: AppDataService,
    public pdSvc: PlaceDataService,
    public appSvc: AppService,
    public bwfm: BwfmService
  ) { }

  ngOnInit(): void {
    this.appData.getAllDdl();
    this.frmObj = {
      place: new FormControl(''),
      productFamily: new FormControl(''),
      productName: new FormControl(''),
      part: new FormControl(''),
      brand: new FormControl(''),
      model: new FormControl(''),
      serialNo: new FormControl(''),
      purshcaseDate: new FormControl(),
    };
    this.bwfm.FrmSvc.init(this.frmObj);
    this.filteredPNames = this.appData.productNames;
  }

  filterPNames() {
    try {
      let pFamily = this.bwfm.FrmSvc.getCtrl('productFamily').value;
      const val = pFamily.codeValue;
      let fPNames = this.appData.productNames.filter((t) => t.belongsTo === val);
      console.log('pFamily=', pFamily, fPNames);
      this.filteredPNames = fPNames;
    } catch (error) {
      this.filteredPNames = this.appData.productNames;
    }
  }

  onFileChanged(event) {
    // onFileChanged(event) {
    console.log('event=', event);
    const selectedFile = event.target.files[0];
    this.appSvc.uploadImage(selectedFile).subscribe((res: any) => {
      this.uploadedImage = res.data;
    });
  }

  getPartsAndModels() {
    this.getParts();
    this.getModels();
  }

  getParts() {
    let pFamilyObj = this.bwfm.FrmSvc.getCtrl('productFamily').value;
    let pNameObj = this.bwfm.FrmSvc.getCtrl('productName').value;
    let pFamily = pFamilyObj.codeValue;
    let pName = pNameObj.codeValue;
    this.appData.getParts(pFamily, pName).subscribe((res) => {
      console.log('getparts res=', res);
    });
  }

  getModels() {
    let pFamilyObj = this.bwfm.FrmSvc.getCtrl('productFamily').value;
    let pNameObj = this.bwfm.FrmSvc.getCtrl('productName').value;
    let pFamily = pFamilyObj.codeValue;
    let pName = pNameObj.codeValue;
    this.appData.getModels(pFamily, pName).subscribe((res) => {
      console.log('getmodels res=', res);
    });
  }

  resetForm() {
    this.isUpdate = false;
    this.prodModel = null;
    this.bwfm.FrmSvc.reset();
  }

  setValue(prodModel) {
    this.isUpdate = true;
    this.prodModel = prodModel;
    this.bwfm.FrmSvc.init(this.frmObj, this.prodModel);
  }

  saveOrUpdate() {
    // console.log('this.bwfm.FrmSvc.value=', this.bwfm.FrmSvc.value);
    const model = this.bwfm.FrmSvc.value;
    if (this.uploadedImage) {
      model.img = {};
      model.img.attachmentId = this.uploadedImage._id;
      model.img.attachmentIdAlias = this.uploadedImage._id;
      model.img.attachmentIdLabel = this.uploadedImage.name;
      model.img.imageUrl = this.uploadedImage.s3Url;
    }
    this.prodSvc.saveOrUpdate(model).subscribe((res) => {
      this.evtDone.emit({ err: false, msg: 'Product registered successfully !' });
    });
  }

  calcelOp() {
    this.resetForm();
    this.evtCancel.emit();
  }
}
