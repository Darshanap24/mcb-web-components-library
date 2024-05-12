import { ButtonComponent } from './../../button/button.component';
import { ModalComponent } from './../../modal/modal.component';
import { GridComponent } from './../../grid/grid.component';
import { TextareaComponent } from './../../textarea/textarea.component';
import { SurveyComponent } from './../survey.component';
import { CommonModule } from '@angular/common';
import { TypographyComponent } from './../../typography/typography.component';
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
  title: 'Survey',
  component: SurveyComponent,
  decorators: [
    moduleMetadata({
      imports: [FormsModule, ReactiveFormsModule, CommonModule],
      declarations: [
        SurveyComponent,
        TypographyComponent,
        TextareaComponent,
        GridComponent,
        ModalComponent,
        ButtonComponent
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '62baf531fced78ff6be8039d',
      componentPath: '../survey.component'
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

export const Survey = args => ({
  component: SurveyComponent,
  template: `<dsm-survey [ratings]="ratings" [feedbackMsg]="feedbackMsg"></dsm-survey>`,
  props: {
    ...args
  }
});

Survey.args = {
  feedbackMsg: new FormControl(''),
  ratings: [
    {
      id: 1,
      title: "I'm very happy!",
      selectedIcon: 'assets/images/inlove_selected.svg',
      unselectedIcon: 'assets/images/inlove_unselected.svg',
      checked: false
    },
    {
      id: 2,
      title: 'It was okay.',
      selectedIcon: 'assets/images/happy_selected.svg',
      unselectedIcon: 'assets/images/happy_unselected.svg',
      checked: false
    },
    {
      id: 3,
      title: 'Rather not to say.',
      selectedIcon: 'assets/images/indifferent_selected.svg',
      unselectedIcon: 'assets/images/indifferent_unselected.svg',
      checked: false
    },
    {
      id: 4,
      title: "I'm unhappy.",
      selectedIcon: 'assets/images/sad_selected.svg',
      unselectedIcon: 'assets/images/sad_unselected.svg',
      checked: false
    },
    {
      id: 5,
      title: 'Not today!!',
      selectedIcon: 'assets/images/angry_selected.svg',
      unselectedIcon: 'assets/images/angry_unselected.svg',
      checked: false
    }
  ]
};
