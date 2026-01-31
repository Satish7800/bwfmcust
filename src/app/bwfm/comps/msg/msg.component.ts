import { AppService } from 'src/app/services/app.service';
import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-msg',
  templateUrl: './msg.component.html',
  styleUrls: ['./msg.component.scss'],
})
export class MsgComponent implements OnInit {
  constructor(@Inject(MAT_DIALOG_DATA) public data: any, public appSvc: AppService) {}

  ngOnInit(): void {}
}
