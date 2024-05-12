import { ButtonComponent } from '../../button/button.component';
import { TypographyComponent } from '../../typography/typography.component';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
// import { BrowserModule } from '@angular/platform-browser';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ProgressWithPercentageComponent } from '../progress-with-percentage.component';
import { Dimensions } from '../../../constants/viewPortsDimensions';

export default {
  title: 'ProgressBar with Percentage',
  component: ProgressWithPercentageComponent,
  argTypes: {
    percent: { description: "Used to specify value in percentage to progress bar", control: { type: 'number' } }
  },
  decorators: [
    moduleMetadata({
      imports: [CommonModule],
      declarations: [
        ProgressWithPercentageComponent,
        TypographyComponent,
        ButtonComponent
      ],
      schemas: [NO_ERRORS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '612e028c4b554637b95e7086',
      componentPath: '../progress-with-percentage.component'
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

export const progressBarWithPercent = args => ({
  component: ProgressWithPercentageComponent,
  template: `<dsm-progress-with-percentage [percent]="percent"></dsm-progress-with-percentage>`,
  props: {
    ...args
  }
});

progressBarWithPercent.args = {
  percent: 35
};
