import { ButtonComponent } from './../../button/button.component';
import { TypographyComponent } from './../../typography/typography.component';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
// import { BrowserModule } from '@angular/platform-browser';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ProgressBarComponent } from '../progress-bar.component';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/compiler';
import { Dimensions } from '../../../constants/viewPortsDimensions';

export default {
  title: 'ProgressBar',
  component: ProgressBarComponent,
  argTypes: {
    percent: {
      description: 'Used to specify value in percentage to progress bar',
      control: { type: 'number' },
      table: { category: 'Attributes' }
    }
  },
  decorators: [
    moduleMetadata({
      imports: [CommonModule],
      declarations: [
        ProgressBarComponent,
        TypographyComponent,
        ButtonComponent
      ],
      schemas: [NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '612e027fc0698589189e9930',
      componentPath: '../progress-bar.component'
    },
    docs: {
      source: {
        type: 'auto'
      }
    },
    viewport: {
      viewports: Dimensions
    }
  }
};

export const defaultProgressBar = args => ({
  component: ProgressBarComponent,
  template: `<dsm-progress-bar [percent]="35"></dsm-progress-bar>`,
  props: {
    ...args
  }
});
