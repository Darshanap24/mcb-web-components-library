import { FlagSelectComponent } from '../../flag-select/flag-select.component';
import { TypographyComponent } from '../../typography/typography.component';
import { CheckboxComponent } from '../../checkbox/checkbox.component';
import { moduleMetadata } from '@storybook/angular';
import {
  FormControl,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { SelectWithInputComponent } from '../select-with-input.component';
import { Dimensions } from '../../../constants/viewPortsDimensions';

export default {
  title: 'Select with input',
  argTypes: {},
  component: SelectWithInputComponent,
  decorators: [
    moduleMetadata({
      imports: [FormsModule, ReactiveFormsModule],
      declarations: [
        SelectWithInputComponent,
        CheckboxComponent,
        TypographyComponent,
        FlagSelectComponent
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '63f8c93701b1a675696de21d',
      componentPath: '../select-with-input.component'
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

export const ColumnFixed = (args: any) => ({
  component: SelectWithInputComponent,
  template: `<div style="width:320px;">
  <dsm-select-with-input
  [label]="label"
  [helpText]="helpText"
  [variant]="variant"
  [placeholder]="placeholder"
  [disabled]="disabled"
  [inputPlaceholder]="inputPlaceholder"
  [readOnly]="readOnly"
  [className]="className"
  [control]="control"
  [inputControl]="inputControl"
  [readonly]="readOnly"
  [maxlength]="maxlength"
  [minlength]="minlength"
  [pattern]="pattern"
  [withInput]="withInput"
  [showCodes]="showCodes"
  [customErrorMessage]="customErrorMessage"
  (onChange)="onChange"
  (onSelectAll)="onSelectAll"
  [columnFixed]="columnFixed"
  (onClearAll)="onClearAll">
  </dsm-select-with-input>
              </div>`,
  props: {
    ...args
  }
});

ColumnFixed.args = {
  label: 'Label Name',
  helpText: '',
  placeholder: 'Select',
  disabled: false,
  readOnly: false,
  className: '',
  control: new FormControl({}, [Validators.required]),
  variant: 'flag',
  withInput: true,
  showCodes: true,
  inputPlaceholder: 'Hint',
  inputControl: new FormControl('', [Validators.required]),
  columnFixed: true,
  customErrorMessage: 'Invalid!!'
};
