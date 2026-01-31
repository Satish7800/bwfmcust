import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FullScreenTestComponent } from './full-screen-test.component';

describe('FullScreenTestComponent', () => {
  let component: FullScreenTestComponent;
  let fixture: ComponentFixture<FullScreenTestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FullScreenTestComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FullScreenTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
