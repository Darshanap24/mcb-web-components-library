import { StepperComponent } from './../stepper.component';
import { ButtonComponent } from '../../button/button.component';
import { TypographyComponent } from '../../typography/typography.component';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
// import { BrowserModule } from '@angular/platform-browser';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { Dimensions } from '../../../constants/viewPortsDimensions';

export default {
  title: 'Stepper',
  component: StepperComponent,
  argTypes: {
    alignment: {
      control: { type: 'select', options: ['horizontal', 'vertical'] }
    },
    nextStep: { action: 'step clicked' }
  },
  decorators: [
    moduleMetadata({
      imports: [CommonModule],
      declarations: [StepperComponent, TypographyComponent, ButtonComponent],
      schemas: [NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '612e0290c0698502439e9944',
      componentPath: '../stepper.component'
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

var stepperItems: any = [
  {
    stepIndex: 1,
    label: 'User Identification',
    description: '',
    state: 0,
    date: new Date(),
    time: new Date().getTime()
  },
  {
    stepIndex: 2,
    label: 'OTP Verification',
    description: '',
    state: 0,
    date: new Date(),
    time: new Date().getTime()
  },
  {
    stepIndex: 3,
    label: 'Set Password',
    description: '',
    state: 0,
    date: new Date(),
    time: new Date().getTime()
  },
  {
    stepIndex: 4,
    label: 'Process Complete',
    description: '',
    state: 0,
    date: new Date(),
    time: new Date().getTime()
  }
];

export const stepper = args => ({
  component: StepperComponent,
  template: `<dsm-stepper [currentStep]="currentStep" [alignment]="alignment" [steps]="steps" (nextStep)="nextStep($event)"></dsm-stepper>`,
  props: {
    ...args
  }
});

stepper.args = {
  alignment: 'horizontal',
  steps: stepperItems,
  currentStep: stepperItems[0]
};
