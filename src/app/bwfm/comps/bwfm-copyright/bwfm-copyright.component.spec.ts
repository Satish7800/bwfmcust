import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BwfmCopyrightComponent } from './bwfm-copyright.component';

describe('BwfmCopyrightComponent', () => {
  let component: BwfmCopyrightComponent;
  let fixture: ComponentFixture<BwfmCopyrightComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BwfmCopyrightComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BwfmCopyrightComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
