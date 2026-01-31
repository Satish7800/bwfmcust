import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpeakToResolveComponent } from './speak-to-resolve.component';

describe('SpeakToResolveComponent', () => {
  let component: SpeakToResolveComponent;
  let fixture: ComponentFixture<SpeakToResolveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SpeakToResolveComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SpeakToResolveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
