import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class FormMgrService {
  theForm: FormGroup;
  errorMsg = null;
  errors = [];
  successMsg = null;
  isSubmitted = false;

  get frm() {
    return this.theForm.controls;
  }

  get value() {
    return this.theForm.value;
  }

  get isValid() {
    return this.theForm.valid;
  }

  reset() {
    this.isSubmitted = false;
    this.theForm.reset();
    return false;
  }

  getCtrl(ctrlName) {
    return this.theForm.get(ctrlName);
  }

  hasError(ctrlName) {
    const ctrl = this.getCtrl(ctrlName);
    return this.isSubmitted && ctrl.errors;
    // return ctrlName.invalid && (ctrlName.dirty || ctrlName.touched);
  }

  isReqErr(ctrlName) {
    const ctrl = this.getCtrl(ctrlName);
    return ctrl.errors.required;
  }

  constructor(private fb: FormBuilder) {}

  init(frmObj, initialObj = null) {
    this.theForm = this.fb.group(frmObj);
    if (initialObj) {
      this.theForm.patchValue(initialObj);
    }
  }
}
