import { TagComponent } from '../../tag/tag.component';
import { DividerComponent } from './../../divider/divider.component';
import { ButtonComponent } from '../../button/button.component';
import { ModalComponent } from '../../modal/modal.component';
import { GridComponent } from '../../grid/grid.component';
import { TextareaComponent } from '../../textarea/textarea.component';
import { SurveyStarRatingComponent } from './../survey-star-rating.component';
import { CommonModule } from '@angular/common';
import { TypographyComponent } from '../../typography/typography.component';
import {
  FormControl,
  Validators,
  FormsModule,
  ReactiveFormsModule
} from '@angular/forms';
import { moduleMetadata } from '@storybook/angular';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Dimensions } from '../../../constants/viewPortsDimensions';

export default {
  title: 'Survey star rating',
  component: SurveyStarRatingComponent,
  decorators: [
    moduleMetadata({
      imports: [FormsModule, ReactiveFormsModule, CommonModule],
      declarations: [
        SurveyStarRatingComponent,
        TypographyComponent,
        TextareaComponent,
        GridComponent,
        ModalComponent,
        ButtonComponent,
        DividerComponent,
        TagComponent
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '62baf3e7393396a6cf228638',
      componentPath: '../survey-star-rating.component'
    },
    docs: {
      source: {
        type: 'code'
      }
    },
    viewport: {
      viewports: Dimensions
    }
  }
};

export const SurveyStarRating = args => ({
  component: SurveyStarRatingComponent,
  template: `<dsm-survey-star-rating [feedbackMsg]="feedbackMsg" [options]="options"></dsm-survey-star-rating>`,
  props: {
    ...args
  }
});

SurveyStarRating.args = {
  feedbackMsg: new FormControl(''),
  options: [
    'Communication',
    'Transparency',
    'Quality of Documentation',
    'HR Support',
    'User Experience',
    'Training',
    'Clarity of Policy',
    'Information in iZone',
    'MPower',
    'COVID related issues',
    'Performance Management'
  ]
};
