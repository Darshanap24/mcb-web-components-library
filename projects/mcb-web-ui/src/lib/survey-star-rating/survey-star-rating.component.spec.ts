import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SurveyStarRatingComponent } from './survey-star-rating.component';

describe('SurveyStarRatingComponent', () => {
  let component: SurveyStarRatingComponent;
  let fixture: ComponentFixture<SurveyStarRatingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SurveyStarRatingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SurveyStarRatingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
