import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceReqFormComponent } from './service-req-form.component';

describe('ServiceReqFormComponent', () => {
  let component: ServiceReqFormComponent;
  let fixture: ComponentFixture<ServiceReqFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ServiceReqFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ServiceReqFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
