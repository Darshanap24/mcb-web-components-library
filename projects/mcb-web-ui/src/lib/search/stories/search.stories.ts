import { CommonModule } from '@angular/common';
import { TypographyComponent } from './../../typography/typography.component';
import {
  FormControl,
  Validators,
  FormsModule,
  ReactiveFormsModule
} from '@angular/forms';
import { moduleMetadata } from '@storybook/angular';
import { SearchComponent } from '../search.component';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Dimensions } from '../../../constants/viewPortsDimensions';

export default {
  title: 'Search',
  argTypes: {
    placeholder: { type: 'string' },
    helpText: { type: 'string' },
    disabled: { type: 'boolean' },
    showInfoIcon: { type: 'boolean' },
    change: { action: 'clicked' },
    keyUp: { action: 'keyup' },
    keyDown: { action: 'keyDown' },
    focus: { action: 'focus' },
    blur: { action: 'blur' }
  },
  component: SearchComponent,
  decorators: [
    moduleMetadata({
      imports: [FormsModule, ReactiveFormsModule, CommonModule],
      declarations: [SearchComponent, TypographyComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '6205f42f2306922252fc9f58',
      componentPath: '../search.component'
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

export const Search = args => ({
  component: SearchComponent,
  template: `<div style="width:320px;">
    <dsm-search [helpText]="helpText" [placeholder]="placeholder"
	[disabled]="disabled" [className]="className" [control]="control"></dsm-search>
    </div>`,
  props: {
    ...args
  }
});

Search.args = {
  placeholder: 'Search',
  disabled: false,
  className: '',
  helpText: '',
  control: new FormControl([]),
  formControlName: ''
};
