import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgressWithPercentageComponent } from './progress-with-percentage.component';

describe('ProgressWithPercentageComponent', () => {
  let component: ProgressWithPercentageComponent;
  let fixture: ComponentFixture<ProgressWithPercentageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProgressWithPercentageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProgressWithPercentageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
