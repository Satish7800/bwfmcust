import { MsgComponent } from './../bwfm/comps/msg/msg.component';
import { EventEmitter, Injectable, Output, TemplateRef } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarHorizontalPosition, MatSnackBarVerticalPosition } from '@angular/material/snack-bar';
import { ConfirmComponent } from '../bwfm/comps/confirm/confirm.component';
import { Observable } from 'rxjs';
import { CreateNewRequestComponent } from '../pages/components/create-new-request/create-new-request.component';
import { CreateNewRequestWoProdComponent } from '../pages/components/create-new-request-wo-prod/create-new-request-wo-prod.component';

// public ref: DynamicDialogRef, // public config: DynamicDialogConfig, // public dialogService: DialogService

@Injectable({
  providedIn: 'root',
})
export class PopupService {
  @Output() objPicked: EventEmitter<any> = new EventEmitter<any>();
  @Output() ddlValueChanged: EventEmitter<any> = new EventEmitter<any>();
  extraInfo: any = null; // parent forms can provide this info that will be passed to the popup form
  selectedItem: any;
  dialogRef: any;
  horizontalPosition: MatSnackBarHorizontalPosition = 'end';
  verticalPosition: MatSnackBarVerticalPosition = 'bottom';

  constructor(public dialog: MatDialog, private snackBar: MatSnackBar) { }

  openDlg(component, data) {
    const dialogRef = this.dialog.open(component, data);
    dialogRef.afterClosed().subscribe((result) => {
      console.log(`Dialog result: ${result}`);
    });
  }

  showMsg(msg, title = 'Cognify Solutions Alert', icon = 'error_outline') {
    this.dialogRef = this.dialog.open(MsgComponent, {
      height: '200px',
      width: '600px',
      data: { msg, title, icon },
    });
  }

  closeDlg() {
    this.dialogRef.close();
  }

  confirmDlg(msg, title = 'Cognify Solutions') {
    this.dialogRef = this.dialog.open(ConfirmComponent, {
      height: '200px',
      width: '600px',
      data: { msg, title },
    });

    return this.dialogRef.afterClosed();
  }

  newReqDlg(model, title = 'Cognify Solutions') {
    this.dialogRef = this.dialog.open(CreateNewRequestComponent, {
      height: '530px',
      width: '600px',
      data: { nrModel: model, title },
    });
    return this.dialogRef.afterClosed();
  }

  newReqDlgWoProd(model, title = 'Cognify Solutions') {
    this.dialogRef = this.dialog.open(CreateNewRequestWoProdComponent, {
      height: '530px',
      width: '600px',
      data: { nrModel: model, title },
    });
    return this.dialogRef.afterClosed();
  }

  toast(msg = '') {
    this.snackBar.open(msg, '', {
      horizontalPosition: this.horizontalPosition,
      verticalPosition: this.verticalPosition,
    });
  }
}
