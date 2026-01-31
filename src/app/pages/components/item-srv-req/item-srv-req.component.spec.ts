import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemSrvReqComponent } from './item-srv-req.component';

describe('ItemSrvReqComponent', () => {
  let component: ItemSrvReqComponent;
  let fixture: ComponentFixture<ItemSrvReqComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ItemSrvReqComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ItemSrvReqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
