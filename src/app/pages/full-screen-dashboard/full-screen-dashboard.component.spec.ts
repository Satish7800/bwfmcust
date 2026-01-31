import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FullScreenDashboardComponent } from './full-screen-dashboard.component';

describe('FullScreenDashboardComponent', () => {
  let component: FullScreenDashboardComponent;
  let fixture: ComponentFixture<FullScreenDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FullScreenDashboardComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FullScreenDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
