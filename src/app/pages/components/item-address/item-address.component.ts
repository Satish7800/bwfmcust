import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-item-address',
  templateUrl: './item-address.component.html',
  styleUrls: ['./item-address.component.scss'],
})
export class ItemAddressComponent implements OnInit {
  @Input() item = null;
  constructor() {}

  ngOnInit(): void {}
}
