import { TextareaComponent } from './../textarea.component';
import {
  FormControl,
  Validators,
  FormsModule,
  ReactiveFormsModule
} from '@angular/forms';
import { moduleMetadata } from '@storybook/angular';
import { TypographyComponent } from '../../typography/typography.component';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Dimensions } from '../../../constants/viewPortsDimensions';

export default {
  title: 'Textarea',
  argTypes: {
    label: { type: 'string' },
    placeholder: { type: 'string' },
    helpText: { type: 'string' },
    disabled: { type: 'boolean' },
    readOnly: { type: 'boolean' },
    showInfoIcon: { type: 'boolean' },
    rows: { type: 'number' },
    maxlength: { type: 'number' },
    minlength: { type: 'number' },
    pattern: { type: 'string' },
    change: { action: 'clicked' },
    keyUp: { action: 'keyup' },
    keyDown: { action: 'keyDown' },
    focus: { action: 'focus' },
    blur: { action: 'blur' },
    iconClick: { action: 'iconClick' }
  },
  component: TextareaComponent,
  decorators: [
    moduleMetadata({
      imports: [FormsModule, ReactiveFormsModule],
      declarations: [TextareaComponent, TypographyComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '6205f43ee579eb0d85d0b36c',
      componentPath: '../textarea.component'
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

export const Textarea = args => ({
  component: TextareaComponent,
  template: `<div style="width:320px;">
    <dsm-textarea [label]="label" [helpText]="helpText" [placeholder]="placeholder" [rows]="rows"
	[disabled]="disabled" [readOnly]="readOnly" [customErrorMessage]="customErrorMessage" [className]="className" [position]="position" [control]="control"></dsm-textarea>
    </div>`,
  props: {
    ...args
  }
});

Textarea.args = {
  label: 'Label Name',
  helpText: '',
  placeholder: 'Type here',
  disabled: false,
  readOnly: false,
  className: '',
  rows: 3,
  control: new FormControl('', [Validators.required]),
  customErrorMessage: 'Custom invalid error message'
};
