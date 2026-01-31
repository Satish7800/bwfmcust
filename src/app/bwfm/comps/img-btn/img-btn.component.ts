import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-img-btn',
  templateUrl: './img-btn.component.html',
  styles: [],
})
export class ImgBtnComponent implements OnInit {
  @Output() clicked: EventEmitter<any> = new EventEmitter<any>();
  @Input() txt;
  @Input() icon;
  @Input() type = 'r'; // s-troked, r-aised, i-con
  @Input() col = 'p'; // p-rimary, w-arn, d-anger

  get isPrimary() {
    return this.type === 'r';
  }
  get isRaised() {
    return this.type === 's';
  }
  get isIcon() {
    return this.type === 'i';
  }

  get getCol() {
    switch (this.col) {
      case 'p':
        return 'primary';
      case 'w':
        return 'warn';
      default:
        return 'primary';
    }
  }

  constructor() { }

  ngOnInit(): void { }
}
