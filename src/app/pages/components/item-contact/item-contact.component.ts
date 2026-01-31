import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-item-contact',
  templateUrl: './item-contact.component.html',
  styleUrls: ['./item-contact.component.scss'],
})
export class ItemContactComponent implements OnInit {
  @Input() item = null;
  constructor() {}

  ngOnInit(): void {}
}
